import type { Tone } from "../tone/shapes";
import { asSpoken } from "./build";

/** `tone` is the tone as spoken in this phrase, which can differ from the written mark. */
export type Syllable = { hanzi: string; pinyin: string; tone: Tone };

/** A word and what it means. `blank` marks a spot where learners put something of their own; `name` is a word kept in English letters. */
export type Word = { syllables: Syllable[]; meaning: string; blank?: boolean; name?: string };

/** Something to put in a phrase's blank. `english` is the whole phrase with this choice in it. */
export type Choice = { label: string; english: string; words: Word[] };

export type Phrase = {
  id: string;
  english: string;
  words: Word[];
  note: string;
  /** What can go in the blank. Without `first`, learners choose before they see one. */
  pick?: { label: string; choices: Choice[]; first?: string };
  /** Other people say this to you, so learners listen for it instead of guessing it. */
  theirs?: boolean;
};

export type Check = {
  id: string;
  phrase: string;
  ask: "meaning" | "reply";
  answers: { text: string; pinyin?: string; right?: boolean }[];
  why: string;
};

/** Who speaks in the stories. The same few people turn up in several lessons. */
export type Actor = "you" | "waiter" | "auntie" | "driver" | "seller";

/** One picture of a lesson's opening story, and what is said in it. */
export type Scene = { picture: string; lines: { who: Actor; english: string; words: Word[] }[]; note?: string };

export type Lesson = {
  id: string;
  title: string;
  about: string;
  story?: { title: string; scenes: Scene[] };
  phrases: Phrase[];
  checks: Check[];
  /** What the learner pretends on the call. */
  pretend: string;
  /** What they can do now, shown at the end. */
  done: string;
  /** A proverb that goes with this lesson. */
  saying?: string;
};

export type Proverb = {
  id: string;
  lines: Word[][];
  /** The idea in one plain sentence. */
  means: string;
  /** An English saying with the same idea. */
  like?: string;
  when: string;
  story?: string;
};

export const hanziOf = (words: Word[]) => words.flatMap((w) => w.syllables.map((s) => s.hanzi)).join("");
export const pinyinOf = (words: Word[]) =>
  words.map((w) => (w.blank ? "…" : w.syllables.map((s) => s.pinyin).join(""))).join(" ");

/** The phrase with a choice put in its blank. */
export function filled(phrase: Phrase, label: string | null): { english: string; words: Word[] } {
  const choice = phrase.pick?.choices.find((c) => c.label === (label ?? phrase.pick?.first));
  if (!choice) return phrase;
  return { english: choice.english, words: asSpoken(phrase.words.flatMap((w) => (w.blank ? choice.words : [w]))) };
}
