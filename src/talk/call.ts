import type { Line, TalkProblem } from "../../api/talk";
import type { MicProblem } from "../audio/mic";
import { RATE, resampler, toBase64, toPcm } from "./pcm";
import { getPass } from "./send";

const URL =
  "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=";
const MODEL = "models/gemini-live-1";
const HER_RATE = 24_000;
const CONNECT_MS = 15_000;
/** In minutes. Long enough for the whole chat twice, short enough to spare the free allowance. */
const WRAP_UP = 9;
const LONGEST = 10.5;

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
  serverContent?: {
    modelTurn?: { parts?: { inlineData?: { data?: string } }[] };
    inputTranscription?: { text?: string };
    outputTranscription?: { text?: string };
    interrupted?: boolean;
    turnComplete?: boolean;
  };
};

/** Call this straight from a button press: browsers only let sound start then. */
export function startCall(events: CallEvents): Call {
  const ctx = new AudioContext();
  void ctx.resume();
  const her = ctx.createAnalyser();
  const you = ctx.createAnalyser();
  her.fftSize = you.fftSize = 4096;
  her.connect(ctx.destination);

  let stream: MediaStream | null = null;
  let socket: WebSocket | null = null;
  let ready = false;
  let over = false;
  const timers: ReturnType<typeof setTimeout>[] = [];
  const captions = new Captions(events.onLines);

  // Her voice arrives faster than it is spoken, so each piece is queued after the last.
  let playing: AudioBufferSourceNode[] = [];
  let queuedUntil = 0;
  const play = (data: string) => {
    const raw = atob(data);
    const n = raw.length >> 1;
    if (!n) return;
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
    // A little slack when she starts, so a slow network doesn't chop up her first word.
    queuedUntil = Math.max(queuedUntil, ctx.currentTime + 0.08);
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

  function receive(message: ServerMessage) {
    if (message.setupComplete && !ready) {
      ready = true;
      listen(stream!);
      tell({ text: "[The learner has just joined. Say hello first.]" });
      timers.push(setTimeout(() => tell({ text: "[Time is nearly up. Say a warm goodbye in Mandarin now.]" }), WRAP_UP * 60_000));
      timers.push(setTimeout(() => finish(null), LONGEST * 60_000));
      events.onReady();
    }
    const c = message.serverContent;
    if (!c) return;
    if (c.interrupted) stopPlaying();
    for (const part of c.modelTurn?.parts ?? []) if (part.inlineData?.data && !c.interrupted) play(part.inlineData.data);
    captions.read(c.inputTranscription?.text, c.outputTranscription?.text, !!(c.interrupted || c.turnComplete));
  }

  async function connect() {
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
    const pass = await getPass();
    if (over) return;

    const ws = (socket = new WebSocket(URL + encodeURIComponent(pass)));
    ws.binaryType = "arraybuffer";
    timers.push(setTimeout(() => !ready && finish("unsupported", "No answer in time"), CONNECT_MS));
    // The real setup, with her instructions, is locked inside the pass.
    ws.onopen = () => ws.send(JSON.stringify({ setup: { model: MODEL } }));
    ws.onmessage = ({ data }) => {
      if (over) return;
      try {
        // The service sends its JSON as binary.
        receive(JSON.parse(typeof data === "string" ? data : new TextDecoder().decode(data)));
      } catch {
        // One unreadable message isn't worth losing the call for.
      }
    };
    ws.onclose = ({ code, reason }) => {
      const detail = `${code}${reason ? ` ${reason}` : ""}`;
      const limit = /quota|exhausted|rate limit/i.test(reason);
      finish(limit ? "limit" : ready ? "dropped" : "unsupported", detail);
    };
  }

  connect().catch((e) => finish(typeof e === "string" ? (e as CallProblem) : "unsupported", e instanceof Error ? e.name : ""));

  return {
    nudge: (note) => {
      stopPlaying();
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
