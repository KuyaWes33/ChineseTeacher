import { expect, it } from "vitest";
import type { Tone } from "../tone/shapes";
import { COUNTRIES } from "./countries";
import { meeting } from "./meeting";
import type { Syllable } from "./types";

/** Reads the tone from the written mark, e.g. "hǎo" is 3 and "me" is 5. */
function written(pinyin: string): Tone {
  const mark = pinyin.normalize("NFD").match(/[\u0304\u0301\u030c\u0300]/)?.[0];
  return mark ? ((["\u0304", "\u0301", "\u030c", "\u0300"].indexOf(mark) + 1) as Tone) : 5;
}

const phraseLines = meeting.phrases.map((p) => p.words.flatMap((w) => w.syllables));
const lines: Syllable[][] = [...phraseLines, ...meeting.drills.map((d) => d.syllables), ...COUNTRIES.map((c) => c.syllables)];

it("gives every syllable one character and the tone its mark shows", () => {
  for (const line of lines) {
    line.forEach((s, i) => {
      expect([...s.hanzi].length, s.pinyin).toBe(1);
      // A third tone before another third tone is spoken as a second tone.
      const sandhi = written(s.pinyin) === 3 && line[i + 1] && written(line[i + 1].pinyin) === 3;
      expect([s.pinyin, s.tone]).toEqual([s.pinyin, sandhi ? 2 : written(s.pinyin)]);
    });
  }
});

it("has one right answer per question, about a phrase that exists", () => {
  for (const c of meeting.checks) {
    expect(c.answers.filter((a) => a.right)).toHaveLength(1);
    expect(meeting.phrases.some((p) => p.id === c.phrase)).toBe(true);
  }
});

it("uses a different id for every phrase and drill", () => {
  const ids = [...meeting.phrases, ...meeting.drills].map((x) => x.id);
  expect(new Set(ids).size).toBe(ids.length);
});
