import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import clips from "../audio/clips.json";
import { LINES } from "../audio/lines";
import { DRAWINGS } from "../ui/drawings";
import { written } from "./build";
import { COUNTRIES } from "./countries";
import { ALL_PHRASES, LESSONS } from "./lessons";
import { PROVERBS, todays } from "./proverbs";
import { filled, type Syllable } from "./types";

const sounds = (words: { syllables: Syllable[] }[]) => words.flatMap((w) => w.syllables);
const lines: Syllable[][] = [
  // A blank breaks a phrase, so its sides are checked with each choice put in.
  ...ALL_PHRASES.flatMap((p) => (p.pick ? p.pick.choices.map((c) => sounds(filled(p, c.label).words)) : [sounds(p.words)])),
  ...LESSONS.flatMap((l) => l.story?.scenes.flatMap((s) => s.lines.map((x) => sounds(x.words))) ?? []),
  ...COUNTRIES.map((c) => c.syllables),
  ...PROVERBS.flatMap((p) => p.lines.map(sounds)),
];

it("gives every syllable one character, one sound and the tone its mark shows", () => {
  for (const line of lines) {
    line.forEach((s, i) => {
      expect([...s.hanzi].length, s.pinyin).toBe(1);
      expect(s.pinyin, s.hanzi).toBeTruthy();
      // A third tone before another third tone is spoken as a second tone.
      const sandhi = written(s.pinyin) === 3 && line[i + 1] && written(line[i + 1].pinyin) === 3;
      expect([s.hanzi, s.pinyin, s.tone]).toEqual([s.hanzi, s.pinyin, sandhi ? 2 : written(s.pinyin)]);
    });
  }
});

it("writes 一 and 不 the way they are said", () => {
  for (const line of lines) {
    line.forEach((s, i) => {
      const next = line[i + 1] && written(line[i + 1].pinyin);
      if (!next) return;
      if (s.hanzi === "不") expect(s.pinyin, line.map((x) => x.hanzi).join("")).toBe(next === 4 ? "bú" : "bù");
      if (s.hanzi === "一") expect(s.pinyin, line.map((x) => x.hanzi).join("")).toBe(next === 4 ? "yí" : "yì");
    });
  }
});

it("has one right answer per question, about a phrase in the same lesson", () => {
  for (const l of LESSONS) {
    for (const c of l.checks) {
      expect(c.answers.filter((a) => a.right)).toHaveLength(1);
      expect(l.phrases.some((p) => p.id === c.phrase), c.id).toBe(true);
    }
  }
});

it("uses a different id for every phrase and proverb", () => {
  for (const ids of [ALL_PHRASES.map((x) => x.id), PROVERBS.map((x) => x.id)]) expect(new Set(ids).size).toBe(ids.length);
});

it("has a drawing for every proverb and story picture", () => {
  const wanted = [...PROVERBS.map((p) => p.id), ...LESSONS.flatMap((l) => l.story?.scenes.map((s) => s.picture) ?? [])];
  expect(wanted.filter((id) => !(id in DRAWINGS))).toEqual([]);
  for (const l of LESSONS) if (l.saying) expect(PROVERBS.some((p) => p.id === l.saying)).toBe(true);
});

it("has a recording for every line, with a start time for each syllable", () => {
  const all: Record<string, { file: string; at: number[] }> = clips;
  for (const { id, text } of LINES) {
    expect(all[id], `No recording of ${id}. Run npm run voice`).toBeTruthy();
    expect(existsSync(`public/voice/${all[id].file}`), id).toBe(true);
    expect(all[id].at, id).toHaveLength(text.match(/\p{Script=Han}/gu)!.length);
  }
});

it("moves to another proverb each day", () => {
  const on = (d: number) => todays(new Date(2027, 0, d, 9)).id;
  expect(new Set(Array.from({ length: PROVERBS.length }, (_, i) => on(i + 1))).size).toBe(PROVERBS.length);
  expect(todays(new Date(2027, 0, 5, 0, 1)).id).toBe(todays(new Date(2027, 0, 5, 23, 59)).id);
});
