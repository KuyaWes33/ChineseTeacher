import type { Fix, Line, Reply, SceneId, TalkProblem, TalkRequest } from "../../api/talk";
import type { Take } from "../audio/mic";
import { trackPitch } from "../tone/pitch";
import { RATE, resampler, toBase64, toPcm } from "./pcm";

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

async function post<T>(body: object): Promise<T> {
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

export const send = (body: TalkRequest) => post<Reply>(body);
/** What to open a line for: a conversation, or a proverb told as a story. */
export type Ask = { scene: SceneId; done: string[] } | { story: string };
export const getPass = (ask: Ask, backup: boolean) => post<{ token: string; model: string }>({ want: "call", ...ask, backup });
/** The phrases worth remembering from a call. Long calls are cut to the server's limits, keeping the end. */
export const getRecap = async (lines: Line[]) =>
  (await post<{ fixes: Fix[] }>({ want: "recap", lines: lines.slice(-100).map((l) => ({ who: l.who, text: l.text.slice(0, 300) })) })).fixes;

/** About a fifth of a second of voice, enough for one short word. */
const LEAST_VOICE = 20;

/** The AI makes up words when it is sent silence or noise, so only recordings with a voice in them are sent. */
export const hasVoice = ({ samples, sampleRate }: Take) =>
  trackPitch(samples, sampleRate).filter((f) => f.st !== null).length >= LEAST_VOICE;

/** Packs a recording as a small WAV file, in the text form the server expects. */
export function toWav({ samples, sampleRate }: Take): string {
  const pcm = toPcm(resampler(sampleRate)(samples));
  const bytes = new Uint8Array(44 + pcm.length);
  const view = new DataView(bytes.buffer);
  const word = (at: number, s: string) => [...s].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  word(0, "RIFF");
  view.setUint32(4, 36 + pcm.length, true);
  word(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, RATE, true);
  view.setUint32(28, RATE * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  word(36, "data");
  view.setUint32(40, pcm.length, true);
  bytes.set(pcm, 44);
  return toBase64(bytes);
}
