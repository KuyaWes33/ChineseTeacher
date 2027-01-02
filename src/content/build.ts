import type { Tone } from "../tone/shapes";
import type { Syllable, Word } from "./types";

const MARKS = ["\u0304", "\u0301", "\u030c", "\u0300"];

/** Reads the tone from the written mark, e.g. "hǎo" is 3 and "me" is 5. */
export function written(pinyin: string): Tone {
  const mark = pinyin.normalize("NFD").match(/[\u0304\u0301\u030c\u0300]/)?.[0];
  return mark ? ((MARKS.indexOf(mark) + 1) as Tone) : 5;
}

/**
 * Builds a line from "汉字 pīn yīn = meaning" pieces.
 * A third tone rises before another third tone, as it does when spoken.
 */
export function line(...pieces: string[]): Word[] {
  const words = pieces.map((piece): Word => {
    const [, hanzi, pinyin, meaning] = piece.match(/^(\S+) (.+?) = (.+)$/)!;
    const sounds = pinyin.split(" ");
    return { meaning, syllables: [...hanzi].map((h, i) => ({ hanzi: h, pinyin: sounds[i], tone: written(sounds[i]) })) };
  });
  return asSpoken(words);
}

/** A gap in a phrase, where learners put something of their own. */
export const blank = (meaning: string): Word => ({ syllables: [], meaning, blank: true });

export function asSpoken(words: Word[]): Word[] {
  const all = words.flatMap((w): (Syllable | null)[] => (w.syllables.length ? w.syllables : [null]));
  let i = 0;
  return words.map((w) => {
    if (!w.syllables.length) return i++, w;
    const syllables = w.syllables.map((s) => {
      const next = all[++i];
      return written(s.pinyin) === 3 && next && written(next.pinyin) === 3 ? { ...s, tone: 2 as Tone } : s;
    });
    return { ...w, syllables };
  });
}
