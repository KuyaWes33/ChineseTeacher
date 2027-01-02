import type { Choice, Syllable } from "./types";
import type { Tone } from "../tone/shapes";

const country = (english: string, hanzi: string, pinyin: string, tones: Tone[]) => ({
  english,
  syllables: pinyin.split(" ").map((p, i): Syllable => ({ hanzi: [...hanzi][i], pinyin: p, tone: tones[i] })),
});

export const COUNTRIES = [
  country("Australia", "澳大利亚", "Ào dà lì yà", [4, 4, 4, 4]),
  country("Brazil", "巴西", "Bā xī", [1, 1]),
  country("Canada", "加拿大", "Jiā ná dà", [1, 2, 4]),
  country("France", "法国", "Fǎ guó", [3, 2]),
  country("Germany", "德国", "Dé guó", [2, 2]),
  country("India", "印度", "Yìn dù", [4, 4]),
  country("Indonesia", "印尼", "Yìn ní", [4, 2]),
  country("Japan", "日本", "Rì běn", [4, 3]),
  country("Malaysia", "马来西亚", "Mǎ lái xī yà", [3, 2, 1, 4]),
  country("Philippines", "菲律宾", "Fēi lǜ bīn", [1, 4, 1]),
  country("Singapore", "新加坡", "Xīn jiā pō", [1, 1, 1]),
  country("South Korea", "韩国", "Hán guó", [2, 2]),
  country("Thailand", "泰国", "Tài guó", [4, 2]),
  country("United Kingdom", "英国", "Yīng guó", [1, 2]),
  country("United States", "美国", "Měi guó", [3, 2]),
  country("Vietnam", "越南", "Yuè nán", [4, 2]),
];

const THE = /^United|^Philippines/;
export const COUNTRY_CHOICES: Choice[] = COUNTRIES.map((c) => ({
  label: c.english,
  english: `I’m from ${THE.test(c.english) ? "the " : ""}${c.english}`,
  words: [{ syllables: c.syllables, meaning: c.english }],
}));
