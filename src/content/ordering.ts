import { line } from "./build";
import type { Lesson } from "./types";

const blank = (meaning: string) => ({ syllables: [], meaning, blank: true });

export const ordering: Lesson = {
  id: "ordering",
  title: "Ordering food",
  about: "Ask for dishes and water, say it’s too spicy, and get the bill",
  story: {
    title: "No problem",
    scenes: [
      {
        picture: "door",
        lines: [
          { who: "waiter", english: "Hello!", words: line("你 nǐ = you", "好 hǎo = good") },
          { who: "waiter", english: "How many people?", words: line("几 jǐ = how many", "位 wèi = guests") },
          { who: "you", english: "Just one.", words: line("一 yí = one", "位 wèi = guest") },
        ],
      },
      {
        picture: "menu",
        lines: [
          { who: "you", english: "I’d like this one.", words: line("我 wǒ = I", "要 yào = want", "这个 zhè ge = this one") },
          { who: "waiter", english: "That one’s very spicy!", words: line("这个 zhè ge = this one", "很 hěn = very", "辣 là = spicy") },
          { who: "you", english: "No problem!", words: line("没 méi = no", "问题 wèn tí = problem") },
        ],
      },
      {
        picture: "spicy",
        lines: [
          { who: "you", english: "Too spicy!", words: line("太 tài = too", "辣 là = spicy", "了 le = !") },
          { who: "you", english: "Do you have water?", words: line("有 yǒu = have", "水 shuǐ = water", "吗 ma = ?") },
        ],
      },
      {
        picture: "water",
        lines: [
          { who: "waiter", english: "Yes!", words: line("有 yǒu = have") },
          { who: "waiter", english: "Hot water.", words: line("热 rè = hot", "水 shuǐ = water") },
          { who: "you", english: "Too hot!", words: line("太 tài = too", "烫 tàng = hot to touch", "了 le = !") },
        ],
        note: "Hot water is the usual drink with a meal in China. For cold, ask for 冰水, bīng shuǐ.",
      },
      {
        picture: "again",
        lines: [
          { who: "you", english: "I’d like a bowl of noodles.", words: line("我 wǒ = I", "要 yào = want", "一碗 yì wǎn = a bowl of", "面 miàn = noodles") },
          { who: "you", english: "Not spicy.", words: line("不要 bú yào = don’t want", "辣 là = spicy") },
          { who: "waiter", english: "Coming up!", words: line("好的 hǎo de = OK") },
        ],
      },
      {
        picture: "swap",
        lines: [
          { who: "you", english: "So delicious!", words: line("太 tài = so", "好吃 hǎo chī = delicious", "了 le = !") },
          { who: "waiter", english: "Too spicy!", words: line("太 tài = too", "辣 là = spicy", "了 le = !") },
        ],
      },
    ],
  },
  phrases: [
    {
      id: "o-many",
      english: "How many people?",
      words: line("几 jǐ = how many", "位 wèi = guests"),
      note: "You’ll hear this at the door. Hold up your fingers, or answer yí wèi for one and liǎng wèi for two.",
      theirs: true,
    },
    {
      id: "o-this",
      english: "I’d like this one",
      words: line("我 wǒ = I", "要 yào = want", "这个 zhè ge = this one"),
      note: "Point at the menu, or at someone else’s plate, and say this. It gets you fed almost anywhere.",
    },
    {
      id: "o-bowl",
      english: "I’d like a bowl of noodles",
      words: [...line("我 wǒ = I", "要 yào = want"), blank("what you’d like")],
      note: "Chinese counts food by what it comes in: a bowl of, a cup of, a bottle of. Change the dish and practise the one you’d really order.",
      pick: {
        label: "Order something else",
        first: "Noodles",
        choices: [
          { label: "Noodles", english: "I’d like a bowl of noodles", words: line("一碗 yì wǎn = a bowl of", "面 miàn = noodles") },
          { label: "Rice", english: "I’d like a bowl of rice", words: line("一碗 yì wǎn = a bowl of", "米饭 mǐ fàn = rice") },
          { label: "Tea", english: "I’d like a cup of tea", words: line("一杯 yì bēi = a cup of", "茶 chá = tea") },
          { label: "Coffee", english: "I’d like a cup of coffee", words: line("一杯 yì bēi = a cup of", "咖啡 kā fēi = coffee") },
          { label: "Water", english: "I’d like a bottle of water", words: line("一瓶 yì píng = a bottle of", "水 shuǐ = water") },
        ],
      },
    },
    {
      id: "o-mild",
      english: "Not spicy, please",
      words: line("不要 bú yào = don’t want", "辣 là = spicy"),
      note: "Say it as you order. Swap là for anything you’d rather not have. For no sugar, it’s bú yào táng.",
    },
    {
      id: "o-too",
      english: "Too spicy!",
      words: [...line("太 tài = too"), blank("what it is"), ...line("了 le = !")],
      note: "tài … le wraps around the word, like “too … !” With something good, it means “so”.",
      pick: {
        label: "Say something else",
        first: "Spicy",
        choices: [
          { label: "Spicy", english: "Too spicy!", words: line("辣 là = spicy") },
          { label: "Delicious", english: "So delicious!", words: line("好吃 hǎo chī = delicious") },
          { label: "Hot to touch", english: "Too hot!", words: line("烫 tàng = hot to touch") },
          { label: "Much", english: "Too much!", words: line("多 duō = much") },
          { label: "Expensive", english: "Too expensive!", words: line("贵 guì = expensive") },
        ],
      },
    },
    {
      id: "o-water",
      english: "Do you have water?",
      words: line("有 yǒu = have", "水 shuǐ = water", "吗 ma = ?"),
      note: "Put ma on the end and it’s a question. “Yes” is just yǒu, and “no” is méi yǒu.",
    },
    {
      id: "o-here",
      english: "For here, or to go?",
      words: line("在这里 zài zhè lǐ = here", "吃 chī = eat", "还是 hái shi = or", "打包 dǎ bāo = pack up"),
      note: "They ask this at the counter. Listen for dǎbāo at the end: it means you’re being offered a bag.",
      theirs: true,
    },
    {
      id: "o-togo",
      english: "To go, thanks",
      words: line("打包 dǎ bāo = pack up", "谢谢 xiè xie = thanks"),
      note: "It also works after a meal, when you want to take home what’s left.",
    },
    {
      id: "o-bill",
      english: "Waiter, the bill, please",
      words: line("服务员 fú wù yuán = waiter", "买单 mǎi dān = pay the bill"),
      note: "Calling out across the room is normal, not rude. Most people then pay with their phone.",
    },
  ],
  checks: [
    {
      id: "c-o-many",
      phrase: "o-many",
      ask: "reply",
      answers: [
        { text: "打包", pinyin: "dǎbāo" },
        { text: "一位", pinyin: "yí wèi", right: true },
        { text: "我要这个", pinyin: "wǒ yào zhège" },
      ],
      why: "jǐ asks “how many”, so answer with a number.",
    },
    {
      id: "c-o-mild",
      phrase: "o-mild",
      ask: "meaning",
      answers: [{ text: "Too spicy!" }, { text: "Do you have water?" }, { text: "Not spicy, please", right: true }],
      why: "bú yào means “don’t want”.",
    },
    {
      id: "c-o-here",
      phrase: "o-here",
      ask: "meaning",
      answers: [{ text: "For here, or to go?", right: true }, { text: "How many people?" }, { text: "Waiter, the bill, please" }],
      why: "chī is “eat” and dǎbāo is “pack up”.",
    },
    {
      id: "c-o-too",
      phrase: "o-too",
      ask: "meaning",
      answers: [{ text: "I’d like a bowl of noodles" }, { text: "Too spicy!", right: true }, { text: "To go, thanks" }],
      why: "tài … le is “too …!”",
    },
    {
      id: "c-o-togo",
      phrase: "o-here",
      ask: "reply",
      answers: [
        { text: "打包，谢谢", pinyin: "dǎbāo, xièxie", right: true },
        { text: "有水吗？", pinyin: "yǒu shuǐ ma?" },
        { text: "一位", pinyin: "yí wèi" },
      ],
      why: "It’s a choice of two, so pick one. dǎbāo means you’ll take it with you.",
    },
  ],
  pretend: "Pretend you’ve just walked into a noodle shop and {her} is the waiter. Get a table, order, and ask for the bill.",
  done: "You can now get a table, order, say how spicy you like it, and pay. Try it at a Chinese restaurant near you.",
  saying: "food",
};
