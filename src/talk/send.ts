import type { Reply, TalkProblem, TalkRequest } from "../../api/talk";
import type { Take } from "../audio/mic";
import { trackPitch } from "../tone/pitch";

const CODE_KEY = "chinese-teacher/code";
let code = "";
try {
  code = localStorage.getItem(CODE_KEY) ?? "";
} catch {
  // Private browsing: the learner types the code each time.
}

export const hasCode = () => code !== "";
export function setCode(next: string) {
  code = next.trim();
  try {
    localStorage.setItem(CODE_KEY, code);
  } catch {
    // Kept in memory for this visit.
  }
}

export async function send(body: TalkRequest): Promise<Reply> {
  let res: Response;
  try {
    res = await fetch("/api/talk", {
      method: "POST",
      // Headers only carry plain letters, so anything else is encoded and simply won't match.
      headers: { "Content-Type": "application/json", "x-access-code": encodeURIComponent(code) },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(32_000),
    });
  } catch {
    throw "busy" satisfies TalkProblem;
  }
  const data = await res.json().catch(() => null);
  if (res.ok && data) return data;
  throw (data?.problem ?? "setup") satisfies TalkProblem;
}

/** About a fifth of a second of voice, enough for one short word. */
const LEAST_VOICE = 20;

/** The AI makes up words when it is sent silence or noise, so only recordings with a voice in them are sent. */
export const hasVoice = ({ samples, sampleRate }: Take) =>
  trackPitch(samples, sampleRate).filter((f) => f.st !== null).length >= LEAST_VOICE;

const RATE = 16_000;

/** Packs a recording as a small WAV file, in the text form the server expects. */
export function toWav({ samples, sampleRate }: Take): string {
  const step = sampleRate / RATE;
  const n = Math.floor(samples.length / step);
  const bytes = new Uint8Array(44 + n * 2);
  const view = new DataView(bytes.buffer);
  const word = (at: number, s: string) => [...s].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  word(0, "RIFF");
  view.setUint32(4, 36 + n * 2, true);
  word(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, RATE, true);
  view.setUint32(28, RATE * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  word(36, "data");
  view.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) {
    // Averaging the samples in each step keeps hiss from folding into the voice.
    const from = Math.floor(i * step);
    const to = Math.max(from + 1, Math.floor((i + 1) * step));
    let sum = 0;
    for (let k = from; k < to; k++) sum += samples[k];
    view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, sum / (to - from))) * 32767, true);
  }
  let text = "";
  for (let i = 0; i < bytes.length; i += 8192) text += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(text);
}
