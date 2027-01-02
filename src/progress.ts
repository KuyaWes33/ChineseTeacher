import type { VoiceRange } from "./tone/judge";

export type Stage = "listen" | "tones" | "understand" | "talk";

/** What this device remembers. Flowers only ever add up: nothing here expires or resets. */
export type Progress = {
  flowers: { lesson: string; on: string }[];
  /** Drills and phrases worth another go, by id. */
  again: string[];
  country: string | null;
  /** Where the learner is in the lesson, so they can close it and carry on later. */
  place: { stage: Stage; at: number } | null;
  pitches: number[];
};

const KEY = "chinese-teacher/v1";
const EMPTY: Progress = { flowers: [], again: [], country: null, place: null, pitches: [] };

export function load(): Progress {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    return EMPTY;
  }
}

export function save(p: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    // Private browsing: the lesson still works, it just won't be remembered.
  }
}

/** Keeps the latest takes only, so the range follows the voice of whoever is practising. */
export const addPitches = (old: number[], next: number[]) => [...old, ...next.map((n) => Math.round(n * 10) / 10)].slice(-280);

/** How low and high the learner speaks, once there is enough variety to tell. */
export function rangeOf(pitches: number[]): VoiceRange | null {
  if (pitches.length < 56) return null;
  const s = [...pitches].sort((a, b) => a - b);
  const low = s[Math.floor(s.length * 0.05)];
  const high = s[Math.floor(s.length * 0.95)];
  return high - low >= 6 ? { low, high } : null;
}
