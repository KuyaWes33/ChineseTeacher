export type Take = { samples: Float32Array; sampleRate: number };
export type MicProblem = "blocked" | "missing";

/** In seconds: the longest take, and how much quiet ends it. */
export type Limits = { longest: number; quiet: number };
export const ONE_WORD: Limits = { longest: 4, quiet: 0.75 };
/** Learners need time to think in the middle of a sentence. */
export const ONE_SENTENCE: Limits = { longest: 14, quiet: 2 };

export type Recording = { done: Promise<Take | null>; stop: () => void; cancel: () => void };

/**
 * Records one short take and stops by itself once the speaker goes quiet.
 * The sound stays in memory on this device. Only the Talk screen sends it on, after telling the learner.
 */
export async function record(onLevel: (level: number) => void, limits: Limits = ONE_WORD): Promise<Recording> {
  if (!navigator.mediaDevices?.getUserMedia) throw "missing" satisfies MicProblem;
  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: false, channelCount: 1 },
    });
  } catch (e) {
    const name = e instanceof DOMException ? e.name : "";
    throw (name === "NotFoundError" || name === "NotReadableError" ? "missing" : "blocked") satisfies MicProblem;
  }
  const ctx = new AudioContext();
  await ctx.resume();
  const source = ctx.createMediaStreamSource(stream);
  const tap = ctx.createScriptProcessor(2048, 1, 1);
  const mute = ctx.createGain();
  mute.gain.value = 0;
  source.connect(tap).connect(mute).connect(ctx.destination);

  const chunks: Float32Array[] = [];
  let length = 0;
  let floor = Infinity;
  let spokeAt = -1;
  let finish!: (take: Take | null) => void;
  const done = new Promise<Take | null>((r) => (finish = r));

  let closed = false;
  const close = (keep: boolean) => {
    if (closed) return;
    closed = true;
    tap.onaudioprocess = null;
    source.disconnect();
    stream.getTracks().forEach((t) => t.stop());
    const { sampleRate } = ctx;
    void ctx.close();
    if (!keep) return finish(null);
    const samples = new Float32Array(length);
    let at = 0;
    for (const c of chunks) {
      samples.set(c, at);
      at += c.length;
    }
    finish({ samples, sampleRate });
  };

  tap.onaudioprocess = (e) => {
    const chunk = new Float32Array(e.inputBuffer.getChannelData(0));
    chunks.push(chunk);
    length += chunk.length;
    let sum = 0;
    for (const v of chunk) sum += v * v;
    const level = Math.sqrt(sum / chunk.length);
    const now = length / ctx.sampleRate;
    // Skip the click of the button before learning how quiet the room is.
    if (now > 0.1 && level > 0) floor = Math.min(floor, level);
    if (now > 0.2 && level > Math.max(0.012, floor * 4)) spokeAt = now;
    onLevel(Math.min(1, level * 9));
    if ((spokeAt > 0 && now - spokeAt > limits.quiet) || now > limits.longest) close(true);
  };

  return { done, stop: () => close(true), cancel: () => close(false) };
}
