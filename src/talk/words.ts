import { customPinyin, pinyin } from "pinyin-pro";
import type { Word } from "../content/types";
import type { Tone } from "../tone/shapes";

// Spoken the way the lesson teaches it, with a light second syllable.
customPinyin({ 名字: "míng zi" });

/** Turns a line of Chinese into staff-ready sentences, with pinyin and the tones as spoken. */
export function toSentences(line: string): Word[][] {
  const sentences: Word[][] = [[]];
  let latin = "";
  const flush = () => {
    if (latin.trim()) sentences.at(-1)!.push({ syllables: [], meaning: "", name: latin.trim() });
    latin = "";
  };
  for (const c of pinyin(line, { type: "all" })) {
    if (c.isZh) {
      flush();
      sentences.at(-1)!.push({ syllables: [{ hanzi: c.origin, pinyin: c.pinyin, tone: (c.num || 5) as Tone }], meaning: "" });
    } else if (/[。？！，,?!.…；;、\n]/.test(c.origin)) {
      flush();
      if (sentences.at(-1)!.length) sentences.push([]);
    } else {
      latin += c.origin;
    }
  }
  flush();
  return sentences.filter((s) => s.length).map(raiseThirds);
}

/** A third tone rises when another third tone follows it. The written mark stays the same. */
function raiseThirds(words: Word[]): Word[] {
  return words.map((w, i) => {
    const s = w.syllables[0];
    if (s?.tone !== 3 || words[i + 1]?.syllables[0]?.tone !== 3) return w;
    return { ...w, syllables: [{ ...s, tone: 2 }] };
  });
}

/** Splits a line that mixes Chinese and English, pairing each character with its pinyin. */
export function withPinyin(line: string): { text: string; pinyin?: string }[] {
  const parts: { text: string; pinyin?: string }[] = [];
  for (const c of pinyin(line, { type: "all" })) {
    const last = parts.at(-1);
    if (c.isZh) parts.push({ text: c.origin, pinyin: c.pinyin });
    else if (last && last.pinyin === undefined) last.text += c.origin;
    else parts.push({ text: c.origin });
  }
  return parts;
}

export const readAloud = (line: string) => pinyin(line, { nonZh: "consecutive" }).replace(/\s+([，。？！,.?!])/g, "$1");
