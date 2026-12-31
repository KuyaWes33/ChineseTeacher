import type { Lesson, Syllable, Word } from "./types";
import type { Tone } from "../tone/shapes";

const syl = (hanzi: string, pinyin: string, tones: Tone[]): Syllable[] =>
  pinyin.split(" ").map((p, i) => ({ hanzi: [...hanzi][i], pinyin: p, tone: tones[i] }));
const word = (hanzi: string, pinyin: string, tones: Tone[], meaning: string): Word => ({
  syllables: syl(hanzi, pinyin, tones),
  meaning,
});
const drillSyl = (hanzi: string, pinyin: string, tones: (1 | 2 | 3 | 4)[]) =>
  pinyin.split(" ").map((p, i) => ({ hanzi: [...hanzi][i], pinyin: p, tone: tones[i] }));

export const meeting: Lesson = {
  id: "meeting",
  title: "Meeting someone",
  about: "Say hello, swap names, and say where you’re from",
  phrases: [
    {
      id: "hello",
      english: "Hello",
      words: [word("你", "nǐ", [2], "you"), word("好", "hǎo", [3], "good")],
      note: "Two low tones in a row are hard to say, so the first one rises. It’s written nǐ hǎo but sounds like ní hǎo.",
    },
    {
      id: "your-name",
      english: "What’s your name?",
      words: [
        word("你", "nǐ", [3], "you"),
        word("叫", "jiào", [4], "are called"),
        word("什么", "shén me", [2, 5], "what"),
        word("名字", "míng zi", [2, 5], "name"),
      ],
      note: "The word order is “you are called what name”. Chinese questions keep the order of the answer.",
    },
    {
      id: "my-name",
      english: "My name is …",
      words: [
        word("我", "wǒ", [3], "I"),
        word("叫", "jiào", [4], "am called"),
        { syllables: [], meaning: "your name", blank: true },
      ],
      note: "Say your own name at the end, just as you normally would.",
    },
    {
      id: "nice",
      english: "Nice to meet you",
      words: [
        word("很", "hěn", [3], "very"),
        word("高兴", "gāo xìng", [1, 4], "happy"),
        word("认识", "rèn shi", [4, 5], "to know"),
        word("你", "nǐ", [3], "you"),
      ],
      note: "A friendly reply once you’ve swapped names. The other person will often say it back to you.",
    },
    {
      id: "which-country",
      english: "Which country are you from?",
      words: [
        word("你", "nǐ", [3], "you"),
        word("是", "shì", [4], "are"),
        word("哪国", "nǎ guó", [3, 2], "which country"),
        word("人", "rén", [2], "person"),
      ],
      note: "Travellers get asked this a lot, so learn to recognise it when you hear it.",
    },
    {
      id: "my-country",
      english: "I’m from …",
      words: [
        word("我", "wǒ", [3], "I"),
        word("是", "shì", [4], "am"),
        { syllables: [], meaning: "country", blank: true },
        word("人", "rén", [2], "person"),
      ],
      note: "It’s the same pattern as the question: swap “which country” for your own.",
      pickCountry: true,
    },
    {
      id: "goodbye",
      english: "Goodbye",
      words: [word("再", "zài", [4], "again"), word("见", "jiàn", [4], "see")],
      note: "Literally “see you again”. Both syllables fall.",
    },
  ],
  drills: [
    { id: "gao", meaning: "tall, high", syllables: drillSyl("高", "gāo", [1]), aim: "High and flat, like holding one note." },
    { id: "ren", meaning: "person", syllables: drillSyl("人", "rén", [2]), aim: "Rise from the middle, like asking “huh?”" },
    { id: "ni", meaning: "you", syllables: drillSyl("你", "nǐ", [3]), aim: "Dip as low as you can, then let it lift a little." },
    { id: "jiao", meaning: "to be called", syllables: drillSyl("叫", "jiào", [4]), aim: "Start high and drop fast, like a firm “No!”" },
    { id: "nihao", meaning: "hello", syllables: drillSyl("你好", "nǐ hǎo", [2, 3]), aim: "Rise first, then go low." },
    { id: "wojiao", meaning: "I’m called", syllables: drillSyl("我叫", "wǒ jiào", [3, 4]), aim: "Stay low, then jump up and drop." },
    { id: "gaoxing", meaning: "happy", syllables: drillSyl("高兴", "gāo xìng", [1, 4]), aim: "Hold it high, then drop." },
    { id: "zaijian", meaning: "goodbye", syllables: drillSyl("再见", "zài jiàn", [4, 4]), aim: "Drop twice. Go back up before the second one." },
  ],
  checks: [
    {
      id: "c-name",
      phrase: "your-name",
      ask: "meaning",
      answers: [{ text: "Which country are you from?" }, { text: "What’s your name?", right: true }, { text: "Nice to meet you" }],
      why: "míngzi means “name”.",
    },
    {
      id: "c-nice",
      phrase: "nice",
      ask: "meaning",
      answers: [{ text: "Nice to meet you", right: true }, { text: "Goodbye" }, { text: "My name is …" }],
      why: "gāoxìng means “happy”: happy to know you.",
    },
    {
      id: "c-country-reply",
      phrase: "which-country",
      ask: "reply",
      answers: [
        { text: "再见", pinyin: "zàijiàn" },
        { text: "我叫 …", pinyin: "wǒ jiào …" },
        { text: "我是 … 人", pinyin: "wǒ shì … rén", right: true },
      ],
      why: "nǎ guó asks “which country”, so you answer with wǒ shì … rén.",
    },
    {
      id: "c-name-reply",
      phrase: "your-name",
      ask: "reply",
      answers: [
        { text: "我叫 …", pinyin: "wǒ jiào …", right: true },
        { text: "我是 … 人", pinyin: "wǒ shì … rén" },
        { text: "你好", pinyin: "nǐ hǎo" },
      ],
      why: "The question uses jiào, and so does the answer: wǒ jiào, then your name.",
    },
    {
      id: "c-bye",
      phrase: "goodbye",
      ask: "reply",
      answers: [
        { text: "你好", pinyin: "nǐ hǎo" },
        { text: "再见", pinyin: "zàijiàn", right: true },
        { text: "我叫 …", pinyin: "wǒ jiào …" },
      ],
      why: "They’re saying goodbye, so say zàijiàn back.",
    },
  ],
};

/** The other situations, in the order they will be written. */
export const COMING = [
  { title: "Ordering food", about: "Ask for dishes, drinks and the bill" },
  { title: "Getting around", about: "Ask the way, take a taxi, catch a train" },
  { title: "Shopping", about: "Ask prices, sizes and for a better deal" },
  { title: "Small talk", about: "Chat about family, work and the weather" },
];
