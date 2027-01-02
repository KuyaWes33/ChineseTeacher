import { meeting } from "./content/meeting";

export type Stage = "listen" | "understand" | "talk";

/** What this device remembers. Flowers only ever add up: nothing here expires or resets. */
export type Progress = {
  flowers: { lesson: string; on: string }[];
  /** Phrases worth another go, by id. */
  again: string[];
  country: string | null;
  /** Where the learner is in the lesson, so they can close it and carry on later. */
  place: { stage: Stage; at: number } | null;
};

const KEY = "chinese-teacher/v1";
const EMPTY: Progress = { flowers: [], again: [], country: null, place: null };

export function load(): Progress {
  try {
    const p: Progress = { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
    // Drop anything that has since been taken out of the lesson.
    return { ...p, again: p.again.filter((id) => meeting.phrases.some((x) => x.id === id)) };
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
