import { blank, line } from "./build";
import type { Lesson } from "./types";

const YUAN = "块 kuài = yuan";

export const shopping: Lesson = {
  id: "shopping",
  title: "Shopping",
  about: "Ask prices, get a better deal, and find your size and colour",
  story: {
    title: "A good price",
    scenes: [
      {
        picture: "stall",
        lines: [
          { who: "you", english: "How much is this?", words: line("这个 zhè ge = this one", "多少 duō shao = how much", "钱 qián = money") },
          { who: "seller", english: "A hundred yuan!", words: line("一百 yì bǎi = a hundred", YUAN) },
        ],
      },
      {
        picture: "gasp",
        lines: [
          { who: "you", english: "Too expensive!", words: line("太 tài = too", "贵 guì = expensive", "了 le = !") },
          { who: "seller", english: "Eighty yuan.", words: line("八十 bā shí = eighty", YUAN) },
        ],
      },
      {
        picture: "bargain",
        lines: [
          { who: "you", english: "A bit cheaper!", words: line("便宜 pián yi = cheap", "一点 yì diǎn = a bit") },
          { who: "seller", english: "Fifty yuan!", words: line("五十 wǔ shí = fifty", YUAN) },
        ],
      },
      {
        picture: "leave",
        lines: [
          { who: "you", english: "No, thanks.", words: line("不要 bú yào = don’t want", "谢谢 xiè xie = thanks") },
          { who: "seller", english: "Twenty! Twenty!", words: line("二十 èr shí = twenty", YUAN, "二十 èr shí = twenty", YUAN) },
        ],
        note: "At a market stall, walking away is part of bargaining. In a shop with price tags, the price is the price.",
      },
      {
        picture: "bought",
        lines: [
          { who: "you", english: "Does it look good?", words: line("好看 hǎo kàn = good-looking", "吗 ma = ?") },
          { who: "seller", english: "Very good!", words: line("很 hěn = very", "好看 hǎo kàn = good-looking") },
        ],
      },
      {
        picture: "street",
        lines: [
          { who: "seller", english: "Ten yuan! Ten yuan!", words: line("十 shí = ten", YUAN, "十 shí = ten", YUAN) },
          { who: "you", english: "Ten yuan?", words: line("十 shí = ten", YUAN, "吗 ma = ?") },
        ],
      },
    ],
  },
  phrases: [
    {
      id: "s-much",
      english: "How much is this?",
      words: line("这个 zhè ge = this one", "多少 duō shao = how much", "钱 qián = money"),
      note: "Pick it up or point at it. If you’re already holding it, duōshao qián is enough.",
    },
    {
      id: "s-price",
      english: "Twenty yuan",
      words: [blank("the number"), ...line(YUAN)],
      note: "Numbers stack up: èrshí is “two tens” and wǔshí is “five tens”. kuài is what people say for yuan, like “bucks”.",
      pick: {
        label: "Hear another price",
        first: "20",
        choices: [
          { label: "5", english: "Five yuan", words: line("五 wǔ = five") },
          { label: "10", english: "Ten yuan", words: line("十 shí = ten") },
          { label: "20", english: "Twenty yuan", words: line("二十 èr shí = twenty") },
          { label: "35", english: "Thirty-five yuan", words: line("三十五 sān shí wǔ = thirty-five") },
          { label: "50", english: "Fifty yuan", words: line("五十 wǔ shí = fifty") },
          { label: "80", english: "Eighty yuan", words: line("八十 bā shí = eighty") },
          { label: "100", english: "A hundred yuan", words: line("一百 yì bǎi = a hundred") },
        ],
      },
      theirs: true,
    },
    {
      id: "s-cheaper",
      english: "A bit cheaper, please",
      words: line("便宜 pián yi = cheap", "一点 yì diǎn = a bit"),
      note: "Say it with a smile, and say tài guì le first. Bargain at markets, not in shops with price tags.",
    },
    {
      id: "s-look",
      english: "I’m just looking",
      words: line("我 wǒ = I", "随便 suí biàn = casually", "看看 kàn kan = have a look"),
      note: "Shop staff often walk along beside you. This tells them kindly that you’re fine on your own.",
    },
    {
      id: "s-no",
      english: "No, thanks",
      words: line("不要 bú yào = don’t want", "谢谢 xiè xie = thanks"),
      note: "For anyone holding something out to you. Say it once, smile, and keep walking.",
    },
    {
      id: "s-colour",
      english: "Do you have a black one?",
      words: [...line("有 yǒu = have"), blank("the colour"), ...line("的 de = one", "吗 ma = ?")],
      note: "de turns a colour into “a … one”, so hēisè de is “a black one”.",
      pick: {
        label: "Ask for another colour",
        first: "Black",
        choices: [
          { label: "Black", english: "Do you have a black one?", words: line("黑色 hēi sè = black") },
          { label: "White", english: "Do you have a white one?", words: line("白色 bái sè = white") },
          { label: "Red", english: "Do you have a red one?", words: line("红色 hóng sè = red") },
          { label: "Blue", english: "Do you have a blue one?", words: line("蓝色 lán sè = blue") },
        ],
      },
    },
    {
      id: "s-size",
      english: "Do you have a bigger one?",
      words: [...line("有 yǒu = have"), blank("what you need"), ...line("的 de = one", "吗 ma = ?")],
      note: "The same pattern again. yìdiǎn means “a bit”, so dà yìdiǎn is “a bit big”, or bigger.",
      pick: {
        label: "Ask for something else",
        first: "Bigger",
        choices: [
          { label: "Bigger", english: "Do you have a bigger one?", words: line("大 dà = big", "一点 yì diǎn = a bit") },
          { label: "Smaller", english: "Do you have a smaller one?", words: line("小 xiǎo = small", "一点 yì diǎn = a bit") },
          { label: "Cheaper", english: "Do you have a cheaper one?", words: line("便宜 pián yi = cheap", "一点 yì diǎn = a bit") },
        ],
      },
    },
    {
      id: "s-try",
      english: "Can I try it on?",
      words: line("可以 kě yǐ = can", "试试 shì shi = try", "吗 ma = ?"),
      note: "kěyǐ … ma asks permission for almost anything. If they say kěyǐ back, that’s a yes.",
    },
    {
      id: "s-card",
      english: "Can I pay by card?",
      words: line("可以 kě yǐ = can", "刷卡 shuā kǎ = swipe a card", "吗 ma = ?"),
      note: "Most people pay by phone, and small stalls may not take foreign cards. Set up Alipay or WeChat Pay before you travel.",
    },
  ],
  checks: [
    {
      id: "c-s-price",
      phrase: "s-price",
      ask: "meaning",
      answers: [{ text: "12 yuan" }, { text: "20 yuan", right: true }, { text: "50 yuan" }],
      why: "èr is two and shí is ten, so it’s two tens. Twelve is the other way round: shí’èr.",
    },
    {
      id: "c-s-much",
      phrase: "s-much",
      ask: "reply",
      answers: [
        { text: "五十块", pinyin: "wǔshí kuài", right: true },
        { text: "我随便看看", pinyin: "wǒ suíbiàn kànkan" },
        { text: "可以", pinyin: "kěyǐ" },
      ],
      why: "duōshao qián asks “how much money”, so the answer is a price.",
    },
    {
      id: "c-s-cheaper",
      phrase: "s-cheaper",
      ask: "meaning",
      answers: [{ text: "No, thanks" }, { text: "Can I pay by card?" }, { text: "A bit cheaper, please", right: true }],
      why: "piányi is “cheap” and yìdiǎn is “a bit”.",
    },
    {
      id: "c-s-size",
      phrase: "s-size",
      ask: "meaning",
      answers: [{ text: "Do you have a bigger one?", right: true }, { text: "Do you have a smaller one?" }, { text: "Do you have a black one?" }],
      why: "dà is “big”. Smaller would be xiǎo yìdiǎn.",
    },
    {
      id: "c-s-try",
      phrase: "s-try",
      ask: "meaning",
      answers: [{ text: "How much is this?" }, { text: "Can I try it on?", right: true }, { text: "I’m just looking" }],
      why: "shì is “try”. Saying it twice makes it light, like “have a try”.",
    },
  ],
  pretend: "Pretend you’re at a market stall and {her} is the seller. Ask for what you want, find out the price, and get it down.",
  done: "You can now ask a price, understand it, and get a better one. Try reading price tags out loud in Chinese this week.",
  saying: "shops",
};
