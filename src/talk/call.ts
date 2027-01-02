import type { Line, TalkProblem } from "../../api/talk";
import type { MicProblem } from "../audio/mic";
import { RATE, resampler, toBase64, toPcm } from "./pcm";
import { getPass, type Ask } from "./send";

const URL =
  "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=";
const HER_RATE = 24_000;
const CONNECT_MS = 15_000;
/** In minutes. Google may cut a call off at about ten, so finish properly before that. */
const WRAP_UP = 8;
const LONGEST = 9.5;

export type CallProblem = TalkProblem | MicProblem | "unsupported" | "dropped";
export type CallEvents = {
  onLines: (lines: Line[]) => void;
  onReady: () => void;
  /** `detail` is the service's own wording, for whoever has to fix it. */
  onEnd: (problem: CallProblem | null, detail: string) => void;
};
export type Call = {
  /** Tells her something on the learner's behalf, such as that they are stuck. */
  nudge: (note: string) => void;
  end: () => void;
  talking: () => boolean;
  /** Taps on both voices, for drawing them. Null until connected. */
  voices: () => { you: AnalyserNode; her: AnalyserNode } | null;
};

type ServerMessage = {
  setupComplete?: object;
  /** The service is about to close this connection. */
  goAway?: object;
  serverContent?: {
    modelTurn?: { parts?: { inlineData?: { data?: string } }[] };
    inputTranscription?: { text?: string };
    outputTranscription?: { text?: string };
    interrupted?: boolean;
    generationComplete?: boolean;
    turnComplete?: boolean;
  };
};

/** Newer iPhones let a page say what its sound is for. Without this, the silent switch mutes a story. */
const soundFor = (type: "playback" | "auto") => {
  const session = (navigator as { audioSession?: { type: string } }).audioSession;
  if (session) session.type = type;
};

/**
 * Call this straight from a button press: browsers only let sound start then.
 * A story is a call where only she talks, so it never opens the microphone.
 */
export function startCall(ask: Ask, events: CallEvents): Call {
  const story = "story" in ask;
  if (story) soundFor("playback");
  const ctx = new AudioContext();
  void ctx.resume();
  const her = ctx.createAnalyser();
  const you = ctx.createAnalyser();
  her.fftSize = you.fftSize = 4096;
  her.connect(ctx.destination);

  let stream: MediaStream | null = null;
  let awake: WakeLockSentinel | null = null;
  let socket: WebSocket | null = null;
  let ready = false;
  let over = false;
  let closing = false;
  /** The whole story has arrived, so losing the connection no longer matters. */
  let allHere = false;
  /** She is still sending a reply, though it may be a few seconds ahead of what is heard. */
  let sending = false;
  /** Ignore the rest of a reply the learner has cut short. */
  let skipping = false;
  const timers: ReturnType<typeof setTimeout>[] = [];
  const captions = new Captions(events.onLines);

  // Her voice arrives faster than it is spoken, so each piece is queued after the last.
  let playing: AudioBufferSourceNode[] = [];
  let queuedUntil = 0;
  const play = (data: string) => {
    const raw = atob(data);
    const n = raw.length >> 1;
    // A reply can open with a scrap of empty sound, which would only click.
    if (n <= 2) return;
    const buffer = ctx.createBuffer(1, n, HER_RATE);
    const out = buffer.getChannelData(0);
    for (let i = 0; i < n; i++) {
      const v = raw.charCodeAt(i * 2) | (raw.charCodeAt(i * 2 + 1) << 8);
      out[i] = (v > 32767 ? v - 65536 : v) / 32768;
    }
    const piece = ctx.createBufferSource();
    piece.buffer = buffer;
    piece.connect(her);
    piece.onended = () => (playing = playing.filter((p) => p !== piece));
    // A little slack when she starts or falls behind, so a slow network doesn't chop up her words.
    if (queuedUntil < ctx.currentTime) queuedUntil = ctx.currentTime + 0.15;
    piece.start(queuedUntil);
    queuedUntil += buffer.duration;
    playing.push(piece);
  };
  const stopPlaying = () => {
    for (const p of playing) p.stop();
    playing = [];
    queuedUntil = 0;
  };

  const tell = (realtimeInput: object) => {
    if (ready && socket?.readyState === WebSocket.OPEN) socket.send(JSON.stringify({ realtimeInput }));
  };

  const finish = (problem: CallProblem | null, detail = "") => {
    if (over) return;
    over = true;
    timers.forEach(clearTimeout);
    stopPlaying();
    stream?.getTracks().forEach((t) => t.stop());
    socket?.close(1000);
    void ctx.close();
    void awake?.release();
    if (story) soundFor("auto");
    events.onEnd(problem, detail);
  };

  function listen(mic: MediaStream) {
    const source = ctx.createMediaStreamSource(mic);
    source.connect(you);
    const tap = ctx.createScriptProcessor(2048, 1, 1);
    const mute = ctx.createGain();
    mute.gain.value = 0;
    source.connect(tap).connect(mute).connect(ctx.destination);
    const shrink = resampler(ctx.sampleRate);
    tap.onaudioprocess = (e) => {
      const data = toBase64(toPcm(shrink(e.inputBuffer.getChannelData(0))));
      tell({ audio: { data, mimeType: `audio/pcm;rate=${RATE}` } });
    };
  }

  /** Waits for a gap, so she isn't told to finish in the middle of a sentence. */
  function wrapUp() {
    if (sending || queuedUntil > ctx.currentTime) timers.push(setTimeout(wrapUp, 500));
    else tell({ text: "[Time is nearly up. Say a warm goodbye in Mandarin now.]" });
  }

  /** She has sent the whole story, but is still saying it. */
  function theEnd() {
    if (queuedUntil + 0.5 > ctx.currentTime) timers.push(setTimeout(theEnd, 200));
    else finish(queuedUntil ? null : "unsupported");
  }

  function receive(message: ServerMessage) {
    if (message.setupComplete && !ready) {
      ready = true;
      if (stream) listen(stream);
      tell({ text: story ? "[They are listening. Tell the whole story now.]" : "[The learner has just joined. Say hello first.]" });
      if (!story) timers.push(setTimeout(wrapUp, WRAP_UP * 60_000));
      timers.push(setTimeout(() => finish(null), LONGEST * 60_000));
      events.onReady();
    }
    if (message.goAway) closing = true;
    const c = message.serverContent;
    if (!c) return;
    if (c.interrupted) stopPlaying();
    else if (c.modelTurn) {
      sending = true;
      if (!skipping) for (const part of c.modelTurn.parts ?? []) if (part.inlineData?.data) play(part.inlineData.data);
    }
    if (c.interrupted || c.generationComplete || c.turnComplete) sending = skipping = false;
    const caption = () => captions.read(c.inputTranscription?.text, c.outputTranscription?.text, !!(c.interrupted || c.turnComplete));
    // A whole story arrives in seconds, so its words wait until she gets to them.
    if (story) timers.push(setTimeout(caption, Math.max(0, queuedUntil - ctx.currentTime) * 1000));
    else caption();
    if (story && c.turnComplete) {
      allHere = true;
      theEnd();
    }
  }

  async function connect() {
    // A phone that goes to sleep would cut her off.
    navigator.wakeLock?.request("screen").then(
      (lock) => (over ? void lock.release() : (awake = lock)),
      () => {},
    );
    if (story) return dial(false);
    if (!navigator.mediaDevices?.getUserMedia) throw "missing" satisfies CallProblem;
    try {
      // Echo cancelling matters here: without it she hears herself through the speaker and stops talking.
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 },
      });
    } catch (e) {
      const name = e instanceof DOMException ? e.name : "";
      throw (name === "NotFoundError" || name === "NotReadableError" ? "missing" : "blocked") satisfies CallProblem;
    }
    if (over) return stream.getTracks().forEach((t) => t.stop());
    await dial(false);
  }

  async function dial(backup: boolean) {
    const pass = await getPass(ask, backup);
    if (over) return;

    const ws = (socket = new WebSocket(URL + encodeURIComponent(pass.token)));
    let told = false;
    ws.binaryType = "arraybuffer";
    timers.push(setTimeout(() => !ready && ws.readyState < WebSocket.CLOSING && lost("No answer in time", false), CONNECT_MS));
    // The real setup, with her instructions, is locked inside the pass.
    ws.onopen = () => ws.send(JSON.stringify({ setup: { model: pass.model } }));
    ws.onmessage = ({ data }) => {
      if (over || told) return;
      try {
        // The service sends its JSON as binary.
        receive(JSON.parse(typeof data === "string" ? data : new TextDecoder().decode(data)));
      } catch {
        // One unreadable message isn't worth losing the call for.
      }
    };
    ws.onclose = ({ code, reason }) => {
      lost(`${code}${reason ? ` ${reason}` : ""}`, /quota|exhausted|rate limit/i.test(reason));
    };
    const lost = (detail: string, limit: boolean) => {
      if (told || allHere) return;
      told = true;
      if (ready) return finish(closing ? null : limit ? "limit" : "dropped", detail);
      if (backup || over) return finish(limit ? "limit" : "unsupported", detail);
      ws.close(1000);
      dial(true).catch(fail);
    };
  }

  const fail = (e: unknown) => finish(typeof e === "string" ? (e as CallProblem) : "unsupported", e instanceof Error ? e.name : "");
  connect().catch(fail);

  return {
    nudge: (note) => {
      stopPlaying();
      skipping = sending;
      tell({ text: `[${note}]` });
    },
    end: () => finish(null),
    talking: () => queuedUntil > ctx.currentTime,
    voices: () => (ready && !over ? { you, her } : null),
  };
}

/**
 * Puts the two transcripts in speaking order. They arrive in small pieces and not in step:
 * what the learner said often turns up after her answer has begun.
 */
export class Captions {
  private lines: Line[] = [];
  private mine: Line | null = null;
  private hers: Line | null = null;
  constructor(private show: (lines: Line[]) => void) {}

  read(mine: string | undefined, hers: string | undefined, turnOver: boolean) {
    if (mine) {
      if (this.mine) this.mine.text += mine;
      else {
        this.mine = { who: "you", text: mine };
        const before = this.hers ? this.lines.indexOf(this.hers) : this.lines.length;
        this.lines.splice(before, 0, this.mine);
      }
    }
    if (hers) {
      if (this.hers) this.hers.text += hers;
      else this.lines.push((this.hers = { who: "her", text: hers }));
    }
    if (turnOver) this.mine = this.hers = null;
    if (mine || hers) this.show(this.lines.map((l) => ({ ...l })));
  }
}
