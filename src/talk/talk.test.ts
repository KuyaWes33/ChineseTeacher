import { expect, it } from "vitest";
import { hasVoice, toWav } from "./send";
import { readAloud, toSentences } from "./words";

const RATE = 48_000;
const take = (seconds: number, at: (t: number) => number) => ({
  samples: Float32Array.from({ length: seconds * RATE }, (_, i) => at(i / RATE)),
  sampleRate: RATE,
});
const voice = (t: number) => 0.2 * Math.sin(2 * Math.PI * 150 * t) + 0.1 * Math.sin(2 * Math.PI * 300 * t);

it("sends voices, but never silence or hiss", () => {
  let seed = 1;
  const hiss = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5) * 0.2;
  expect(hasVoice(take(2, () => 0))).toBe(false);
  expect(hasVoice(take(4, hiss))).toBe(false);
  expect(hasVoice(take(2, (t) => (t > 1 && t < 1.4 ? voice(t) : 0)))).toBe(true);
});

it("packs a recording as 16 kHz WAV", () => {
  const wav = Buffer.from(toWav(take(1, voice)), "base64");
  expect(wav.subarray(0, 4).toString()).toBe("RIFF");
  expect(wav.readUInt32LE(24)).toBe(16_000);
  expect(wav.length).toBe(44 + 16_000 * 2);
});

it("splits a reply into sentences with the tones as spoken", () => {
  const [hello, name] = toSentences("你好！我叫Sam。");
  expect(hello.map((w) => [w.syllables[0].pinyin, w.syllables[0].tone])).toEqual([["nǐ", 2], ["hǎo", 3]]);
  expect(name.map((w) => w.name ?? w.syllables[0].hanzi)).toEqual(["我", "叫", "Sam"]);
  expect(toSentences("名字")[0][1].syllables[0].tone).toBe(5);
});

it("writes pinyin without a gap before punctuation", () => {
  expect(readAloud("你是哪国人？")).toBe("nǐ shì nǎ guó rén？");
});
