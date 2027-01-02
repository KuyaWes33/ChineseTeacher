import { expect, it } from "vitest";
import type { Line } from "../../api/talk";
import { Captions } from "./call";
import { RATE, resampler } from "./pcm";
import { withPinyin } from "./words";

it("resamples in pieces exactly as it would in one go", () => {
  for (const from of [44_100, 48_000]) {
    const sound = Float32Array.from({ length: from }, (_, i) => Math.sin((2 * Math.PI * 200 * i) / from));
    const whole = resampler(from)(sound);
    const shrink = resampler(from);
    const pieces: number[] = [];
    for (let i = 0; i < sound.length; i += 2048) pieces.push(...shrink(sound.subarray(i, i + 2048)));
    expect(Math.abs(whole.length - RATE)).toBeLessThanOrEqual(1);
    expect(Math.abs(pieces.length - whole.length)).toBeLessThanOrEqual(1);
    pieces.slice(0, whole.length).forEach((v, i) => expect(Math.abs(v - whole[i])).toBeLessThan(0.02));
  }
});

it("keeps captions in speaking order when the learner's words arrive late", () => {
  let lines: Line[] = [];
  const c = new Captions((l) => (lines = l));
  c.read(undefined, "Hey! ", false);
  c.read(undefined, "你好！", true);
  c.read(undefined, "Nice. ", false);
  c.read("你", undefined, false);
  c.read("好", "I'm 小林.", true);
  expect(lines).toEqual([
    { who: "her", text: "Hey! 你好！" },
    { who: "you", text: "你好" },
    { who: "her", text: "Nice. I'm 小林." },
  ]);
});

it("adds pinyin to the Chinese in a mixed line only", () => {
  expect(withPinyin("Say 你好, ok?")).toEqual([{ text: "Say " }, { text: "你", pinyin: "nǐ" }, { text: "好", pinyin: "hǎo" }, { text: ", ok?" }]);
});
