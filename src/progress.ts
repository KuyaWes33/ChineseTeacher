import { ALL_PHRASES } from "./content/lessons";
import { PROVERBS } from "./content/proverbs";

export type Stage = "watch" | "listen" | "understand" | "talk";

/** What this device remembers. Flowers only ever add up: nothing here expires or resets. */
export type Progress = {
  flowers: { lesson: string; on: string }[];
  /** Phrases worth another go, by id. */
  again: string[];
  /** What the learner put in a phrase's blank, by phrase id. */
  choices: Record<string, string>;
  /** Where the learner is in a lesson, so they can close it and carry on later. */
  place: { lesson: string; stage: Stage; at: number } | null;
  /** Proverbs they have read, most recent last. */
  proverbs: string[];
};

/** The lessons they have finished, by id. */
export const finished = (p: Progress) => [...new Set(p.flowers.map((f) => f.lesson))];

const KEY = "chinese-teacher/v1";
const EMPTY: Progress = { flowers: [], again: [], choices: {}, place: null, proverbs: [] };

/** Brings what an earlier version of the app saved up to date. */
export function read(stored: string | null): Progress {
  const { country, ...old } = JSON.parse(stored ?? "{}");
  const p: Progress = { ...EMPTY, ...old };
  return {
    ...p,
    // Drop anything that has since been taken out.
    again: p.again.filter((id) => ALL_PHRASES.some((x) => x.id === id)),
    proverbs: p.proverbs.filter((id) => PROVERBS.some((x) => x.id === id)),
    choices: country ? { "my-country": country, ...p.choices } : p.choices,
    place: p.place && { ...p.place, lesson: p.place.lesson ?? "meeting" },
  };
}

export function load(): Progress {
  try {
    return read(localStorage.getItem(KEY));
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
