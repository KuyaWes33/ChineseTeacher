import { describe, expect, it } from "vitest";
import { judge } from "./judge";
import { SHAPES, sample, shapeFor, type Tone } from "./shapes";

type T = 1 | 2 | 3 | 4;
const RATE = 16000;

/** A buzzy synthetic voice that follows the given tones, with a short silence before each syllable. */
function speak(tones: T[], { lowHz, seconds = 0.4, noise = 0 }: { lowHz: number; seconds?: number; noise?: number }) {
  const gap = Math.round(RATE * 0.08);
  const len = Math.round(RATE * seconds);
  const out = new Float32Array(gap + tones.length * (len + gap) + RATE / 5);
  let seed = 7;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  tones.forEach((_, i) => {
    const contour = sample(shapeFor(tones as Tone[], i), len);
    let phase = 0;
    for (let k = 0; k < len; k++) {
      phase += (2 * Math.PI * lowHz * 2 ** ((contour[k] * 2.6) / 12)) / RATE;
      const loud = Math.min(1, k / 400, (len - k) / 800) * 0.2;
      let v = 0;
      for (let h = 1; h <= 6; h++) v += Math.sin(phase * h) / h;
      out[gap + i * (len + gap) + k] = v * loud;
    }
  });
  if (noise) for (let k = 0; k < out.length; k++) out[k] += random() * noise;
  return out;
}

const VOICES = { deep: 85, high: 180 };
const ALL: T[] = [1, 2, 3, 4];

describe.each(Object.entries(VOICES))("a %s voice", (_, lowHz) => {
  it.each(ALL)("accepts tone %i and rejects it as any other tone", (t) => {
    const voice = speak([t], { lowHz, noise: 0.004 });
    const range = { low: 12 * Math.log2(lowHz / 100), high: 12 * Math.log2(lowHz / 100) + 10.4 };
    for (const want of ALL) {
      const v = judge(voice, RATE, [want], range);
      expect(v.kind).toBe("heard");
      if (v.kind === "heard") expect([want, v.ok, v.syllables[0].heard]).toEqual([want, want === t, t]);
    }
  });

  it("hears both tones in a two-syllable word", () => {
    for (const pair of [[2, 3], [3, 4], [1, 4], [4, 4]] as T[][]) {
      const v = judge(speak(pair, { lowHz }), RATE, pair);
      expect(v.kind === "heard" && v.syllables.map((s) => s.heard)).toEqual(pair);
    }
  });
});

it("ignores low rumble under the voice", () => {
  const voice = speak([4], { lowHz: 180 });
  for (let k = 0; k < voice.length; k++) voice[k] += 0.15 * Math.sin((2 * Math.PI * 12 * k) / RATE) + 0.1;
  const v = judge(voice, RATE, [4]);
  expect(v.kind === "heard" && v.ok).toBe(true);
});

it("says so when there is nothing to judge", () => {
  expect(judge(new Float32Array(RATE), RATE, [1])).toEqual({ kind: "unclear", reason: "silent" });
  expect(judge(speak([1], { lowHz: 180, seconds: 0.07 }), RATE, [1]).kind).toBe("unclear");
});

it("keeps every model shape on the five lines", () => {
  for (const s of Object.values(SHAPES).flat()) expect(s >= 0 && s <= 4).toBe(true);
});
