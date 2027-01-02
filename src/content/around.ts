import { blank, line } from "./build";
import type { Lesson } from "./types";

export const around: Lesson = {
  id: "around",
  title: "Getting around",
  about: "Ask the way, take a taxi, and buy a train ticket",
  story: {
    title: "Not far",
    scenes: [
      {
        picture: "ask",
        lines: [
          { who: "you", english: "Excuse me, where’s the train station?", words: line("请问 qǐng wèn = may I ask", "火车站 huǒ chē zhàn = train station", "在 zài = is at", "哪里 nǎ lǐ = where") },
          { who: "auntie", english: "Go straight on.", words: line("一直 yì zhí = straight", "走 zǒu = go") },
        ],
      },
      {
        picture: "far",
        lines: [
          { who: "you", english: "Is it far?", words: line("远 yuǎn = far", "吗 ma = ?") },
          { who: "auntie", english: "Not far, not far!", words: line("不远 bù yuǎn = not far", "不远 bù yuǎn = not far") },
        ],
      },
      {
        picture: "walk",
        lines: [
          { who: "you", english: "Too far!", words: line("太 tài = too", "远 yuǎn = far", "了 le = !") },
          { who: "you", english: "I’m lost!", words: line("我 wǒ = I", "迷路 mí lù = lose the way", "了 le = now") },
        ],
      },
      {
        picture: "taxi",
        lines: [
          { who: "driver", english: "Where are you going?", words: line("你 nǐ = you", "去 qù = go", "哪里 nǎ lǐ = where") },
          { who: "you", english: "I want to go to the train station.", words: line("我 wǒ = I", "要 yào = want", "去 qù = go to", "火车站 huǒ chē zhàn = train station") },
        ],
      },
      {
        picture: "here",
        lines: [
          { who: "driver", english: "We’re here!", words: line("到 dào = arrive", "了 le = now") },
          { who: "you", english: "We’re here?", words: line("到 dào = arrive", "了 le = now", "吗 ma = ?") },
        ],
        note: "The station was just around the corner. Before you take a taxi, it’s worth asking: 远吗？ yuǎn ma?",
      },
      {
        picture: "station",
        lines: [{ who: "auntie", english: "Not far!", words: line("不远 bù yuǎn = not far") }],
      },
    ],
  },
  phrases: [
    {
      id: "a-where",
      english: "Excuse me, where’s the toilet?",
      words: [...line("请问 qǐng wèn = may I ask"), blank("the place"), ...line("在 zài = is at", "哪里 nǎ lǐ = where")],
      note: "Start with qǐngwèn and people will stop to help. The place comes first and “where” comes last.",
      pick: {
        label: "Ask for another place",
        first: "Toilet",
        choices: [
          { label: "Toilet", english: "Excuse me, where’s the toilet?", words: line("洗手间 xǐ shǒu jiān = toilet") },
          { label: "Train station", english: "Excuse me, where’s the train station?", words: line("火车站 huǒ chē zhàn = train station") },
          { label: "Metro station", english: "Excuse me, where’s the metro station?", words: line("地铁站 dì tiě zhàn = metro station") },
          { label: "Hotel", english: "Excuse me, where’s the hotel?", words: line("酒店 jiǔ diàn = hotel") },
        ],
      },
    },
    {
      id: "a-straight",
      english: "Go straight on",
      words: line("一直 yì zhí = straight", "走 zǒu = go"),
      note: "The answer usually comes with a pointing hand. yìzhí means you keep going without turning.",
      theirs: true,
    },
    {
      id: "a-turn",
      english: "Turn left",
      words: [blank("which way")],
      note: "zuǒ is left and yòu is right. Taxi drivers need to hear these from you too.",
      pick: {
        label: "Turn the other way",
        first: "Left",
        choices: [
          { label: "Left", english: "Turn left", words: line("左转 zuǒ zhuǎn = turn left") },
          { label: "Right", english: "Turn right", words: line("右转 yòu zhuǎn = turn right") },
        ],
      },
      theirs: true,
    },
    {
      id: "a-far",
      english: "Is it far?",
      words: line("远 yuǎn = far", "吗 ma = ?"),
      note: "If they say bù yuǎn, it isn’t far. If they say hěn yuǎn, take a taxi.",
    },
    {
      id: "a-lost",
      english: "I’m lost",
      words: line("我 wǒ = I", "迷路 mí lù = lose the way", "了 le = now"),
      note: "Say it and hold out your map. The le at the end tells people something has just changed.",
    },
    {
      id: "a-whereto",
      english: "Where are you going?",
      words: line("你 nǐ = you", "去 qù = go", "哪里 nǎ lǐ = where"),
      note: "The first thing a taxi driver asks. In the north it often sounds like qù nǎr?",
      theirs: true,
    },
    {
      id: "a-go",
      english: "I want to go here",
      words: [...line("我 wǒ = I", "要 yào = want", "去 qù = go to"), blank("the place")],
      note: "Point at the address on your phone and say wǒ yào qù zhèlǐ. It works even when you can’t say the name.",
      pick: {
        label: "Go somewhere else",
        first: "Here",
        choices: [
          { label: "Here", english: "I want to go here", words: line("这里 zhè lǐ = here") },
          { label: "The airport", english: "I want to go to the airport", words: line("机场 jī chǎng = airport") },
          { label: "The train station", english: "I want to go to the train station", words: line("火车站 huǒ chē zhàn = train station") },
          { label: "The hotel", english: "I want to go to the hotel", words: line("酒店 jiǔ diàn = hotel") },
        ],
      },
    },
    {
      id: "a-stop",
      english: "Stop here, thanks",
      words: line("在这里 zài zhè lǐ = here", "停 tíng = stop", "谢谢 xiè xie = thanks"),
      note: "Chinese says where before what: “here stop”. You met zài zhèlǐ when you ordered food.",
    },
    {
      id: "a-ticket",
      english: "I’d like a ticket to Beijing",
      words: [...line("我 wǒ = I", "要 yào = want", "一张 yì zhāng = one", "去 qù = going to"), blank("the city"), ...line("的 de = for", "票 piào = ticket")],
      note: "zhāng is for counting flat things, like tickets and maps. Have your passport ready, because you need it to buy a train ticket.",
      pick: {
        label: "Go to another city",
        first: "Beijing",
        choices: [
          { label: "Beijing", english: "I’d like a ticket to Beijing", words: line("北京 běi jīng = Beijing") },
          { label: "Shanghai", english: "I’d like a ticket to Shanghai", words: line("上海 shàng hǎi = Shanghai") },
          { label: "Chengdu", english: "I’d like a ticket to Chengdu", words: line("成都 chéng dū = Chengdu") },
          { label: "Xi’an", english: "I’d like a ticket to Xi’an", words: line("西安 xī ān = Xi’an") },
        ],
      },
    },
  ],
  checks: [
    {
      id: "c-a-whereto",
      phrase: "a-whereto",
      ask: "reply",
      answers: [
        { text: "不远", pinyin: "bù yuǎn" },
        { text: "我迷路了", pinyin: "wǒ mílù le" },
        { text: "我要去机场", pinyin: "wǒ yào qù jīchǎng", right: true },
      ],
      why: "qù nǎlǐ asks “go where”, so answer with wǒ yào qù and a place.",
    },
    {
      id: "c-a-turn",
      phrase: "a-turn",
      ask: "meaning",
      answers: [{ text: "Turn left", right: true }, { text: "Turn right" }, { text: "Go straight on" }],
      why: "zuǒ is left. Right would be yòu.",
    },
    {
      id: "c-a-where",
      phrase: "a-where",
      ask: "reply",
      answers: [
        { text: "在这里停", pinyin: "zài zhèlǐ tíng" },
        { text: "一直走", pinyin: "yìzhí zǒu", right: true },
        { text: "我要一张票", pinyin: "wǒ yào yì zhāng piào" },
      ],
      why: "They’re asking where the toilet is, so point and tell them the way.",
    },
    {
      id: "c-a-far",
      phrase: "a-far",
      ask: "meaning",
      answers: [{ text: "I’m lost" }, { text: "Stop here, thanks" }, { text: "Is it far?", right: true }],
      why: "yuǎn is “far”, and ma makes it a question.",
    },
    {
      id: "c-a-straight",
      phrase: "a-straight",
      ask: "meaning",
      answers: [{ text: "Turn right" }, { text: "Go straight on", right: true }, { text: "Where are you going?" }],
      why: "zǒu is “go”, and yìzhí means without turning.",
    },
  ],
  pretend: "Pretend you’ve just got into a taxi and {her} is the driver. Her map isn’t working, so tell her where to go, when to turn, and where to stop.",
  done: "You can now ask the way, follow the answer, direct a taxi, and buy a ticket. Next time you’re walking somewhere, say the turns to yourself in Chinese.",
  saying: "start",
};
