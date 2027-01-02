import { ALL_PHRASES, LESSONS } from "../content/lessons";
import { PROVERBS } from "../content/proverbs";
import { filled, hanziOf, type Actor } from "../content/types";

/** Who reads a line: the teacher reads lessons and proverbs, the others act in the stories. */
export type Reader = "teacher" | Actor;
export type Line = { id: string; reader: Reader; text: string };

export const lineId = (text: string, reader: Reader = "teacher") =>
  (reader === "teacher" ? "" : `${reader}:`) + text.replace(/[^\p{Script=Han}]/gu, "");

const teacher = (text: string): Line => ({ id: lineId(text), reader: "teacher", text });
const words = ALL_PHRASES.flatMap((p) => [
  ...p.words.map((w) => hanziOf([w])),
  ...(p.pick?.choices.flatMap((c) => c.words.map((w) => hanziOf([w]))) ?? []),
]);

const all: Line[] = [
  ...ALL_PHRASES.flatMap((p) => (p.pick ? p.pick.choices.map((c) => hanziOf(filled(p, c.label).words)) : [hanziOf(p.words)])).map(teacher),
  ...PROVERBS.flatMap((p) => [p.lines.map(hanziOf).join("，"), ...p.lines.flatMap((l) => l.map((w) => hanziOf([w])))]).map(teacher),
  // Light particles such as 了 and 吗 sound wrong on their own, so they are left out.
  ...words.filter((w) => w && !/^[了吗的呢]$/.test(w)).map(teacher),
  ...LESSONS.flatMap((l) => l.story?.scenes.flatMap((s) => s.lines) ?? []).map((l): Line => {
    const text = hanziOf(l.words);
    return { id: lineId(text, l.who), reader: l.who, text: text + (l.english.match(/[!?]$/)?.[0].replace("!", "！").replace("?", "？") ?? "。") };
  }),
];

/** Every line that is recorded, once each. `npm run voice` records the ones that are missing. */
export const LINES = [...new Map(all.map((l) => [l.id, l])).values()];
