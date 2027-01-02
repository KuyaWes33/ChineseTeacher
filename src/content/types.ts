import type { Tone } from "../tone/shapes";

/** `tone` is the tone as spoken in this phrase, which can differ from the written mark. */
export type Syllable = { hanzi: string; pinyin: string; tone: Tone };

/** A word and what it means. `blank` marks a spot where learners put something of their own; `name` is a word kept in English letters. */
export type Word = { syllables: Syllable[]; meaning: string; blank?: boolean; name?: string };

export type Phrase = { id: string; english: string; words: Word[]; note: string; pickCountry?: boolean };

export type Drill = { id: string; meaning: string; syllables: (Syllable & { tone: 1 | 2 | 3 | 4 })[]; aim: string };

export type Check = {
  id: string;
  phrase: string;
  ask: "meaning" | "reply";
  answers: { text: string; pinyin?: string; right?: boolean }[];
  why: string;
};

export type Lesson = { id: string; title: string; about: string; phrases: Phrase[]; drills: Drill[]; checks: Check[] };

export const hanziOf = (words: Word[]) => words.filter((w) => !w.blank).flatMap((w) => w.syllables.map((s) => s.hanzi)).join("");
export const pinyinOf = (words: Word[]) =>
  words.map((w) => (w.blank ? "…" : w.syllables.map((s) => s.pinyin).join(""))).join(" ");
