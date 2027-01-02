import { blank, line } from "./build";
import type { Choice, Lesson } from "./types";

const job = (label: string, piece: string, a = "a"): Choice => ({ label, english: `I’m ${a} ${label.toLowerCase()}`, words: line(piece) });
const relative = (label: string, piece: string, a = "a"): Choice => ({ label, english: `I have ${a} ${label.toLowerCase()}`, words: line(piece) });

export const smalltalk: Lesson = {
  id: "smalltalk",
  title: "Small talk",
  about: "Chat about the weather, work, family and what you like",
  story: {
    title: "One more question",
    scenes: [
      {
        picture: "bench",
        lines: [
          { who: "auntie", english: "It’s hot today!", words: line("今天 jīn tiān = today", "很 hěn = very", "热 rè = hot") },
          { who: "you", english: "Too hot!", words: line("太 tài = too", "热 rè = hot", "了 le = !") },
        ],
      },
      {
        picture: "work",
        lines: [
          { who: "auntie", english: "What do you do for work?", words: line("你 nǐ = you", "做 zuò = do", "什么 shén me = what", "工作 gōng zuò = work") },
          { who: "you", english: "I’m a teacher.", words: line("我 wǒ = I", "是 shì = am", "老师 lǎo shī = teacher") },
        ],
      },
      {
        picture: "family",
        lines: [
          { who: "auntie", english: "How many people are in your family?", words: line("你 nǐ = you", "家 jiā = family", "有 yǒu = has", "几 jǐ = how many", "口人 kǒu rén = people") },
          { who: "you", english: "Four.", words: line("四 sì = four", "口人 kǒu rén = people") },
        ],
      },
      {
        picture: "married",
        lines: [
          { who: "auntie", english: "Are you married?", words: line("你 nǐ = you", "结婚 jié hūn = marry", "了 le = already", "吗 ma = ?") },
          { who: "you", english: "No …", words: line("没有 méi yǒu = haven’t") },
        ],
        note: "Strangers may ask about your family, your age or your pay. It’s meant as friendly interest. You can laugh and ask back: 你呢？ nǐ ne?",
      },
      {
        picture: "photo",
        lines: [
          { who: "auntie", english: "I have a son!", words: line("我 wǒ = I", "有 yǒu = have", "一个 yí gè = one", "儿子 ér zi = son") },
          { who: "you", english: "Really?", words: line("真的 zhēn de = really", "吗 ma = ?") },
        ],
      },
      {
        picture: "son",
        lines: [
          { who: "waiter", english: "Hello!", words: line("你 nǐ = you", "好 hǎo = good") },
          { who: "you", english: "It’s you!", words: line("是 shì = is", "你 nǐ = you") },
          { who: "waiter", english: "Too spicy!", words: line("太 tài = too", "辣 là = spicy", "了 le = !") },
        ],
      },
    ],
  },
  phrases: [
    {
      id: "t-how",
      english: "How have you been?",
      words: line("你 nǐ = you", "最近 zuì jìn = lately", "怎么样 zěn me yàng = how is it"),
      note: "For someone you’ve met before. zěnmeyàng on its own means “how is it?”, for food, a film or a plan.",
    },
    {
      id: "t-fine",
      english: "Not bad, and you?",
      words: line("还 hái = still", "不错 bú cuò = not bad", "你 nǐ = you", "呢 ne = and …?"),
      note: "nǐ ne sends any question straight back, so you don’t have to say it again. It keeps a chat alive.",
    },
    {
      id: "t-weather",
      english: "It’s hot today",
      words: [...line("今天 jīn tiān = today"), blank("the weather")],
      note: "There’s no “it’s” in Chinese. You just say “today very hot”.",
      pick: {
        label: "Change the weather",
        first: "Hot",
        choices: [
          { label: "Hot", english: "It’s hot today", words: line("很 hěn = very", "热 rè = hot") },
          { label: "Cold", english: "It’s cold today", words: line("很 hěn = very", "冷 lěng = cold") },
          { label: "Raining", english: "It’s raining today", words: line("下雨 xià yǔ = fall rain") },
        ],
      },
    },
    {
      id: "t-work",
      english: "What do you do for work?",
      words: line("你 nǐ = you", "做 zuò = do", "什么 shén me = what", "工作 gōng zuò = work"),
      note: "One of the first things people ask. You know shénme from asking someone’s name.",
      theirs: true,
    },
    {
      id: "t-job",
      english: "I’m a …",
      words: [...line("我 wǒ = I", "是 shì = am"), blank("your work")],
      note: "The same wǒ shì you use for your country. There’s no word for “a”, so the job comes straight after.",
      pick: {
        label: "Your work",
        choices: [
          job("Business owner", "老板 lǎo bǎn = boss"),
          job("Cook", "厨师 chú shī = cook"),
          job("Doctor", "医生 yī shēng = doctor"),
          job("Driver", "司机 sī jī = driver"),
          job("Engineer", "工程师 gōng chéng shī = engineer", "an"),
          job("Nurse", "护士 hù shi = nurse"),
          job("Office worker", "上班族 shàng bān zú = office worker", "an"),
          job("Student", "学生 xué sheng = student"),
          job("Teacher", "老师 lǎo shī = teacher"),
        ],
      },
    },
    {
      id: "t-family",
      english: "How many people are in your family?",
      words: line("你 nǐ = you", "家 jiā = family", "有 yǒu = has", "几 jǐ = how many", "口人 kǒu rén = people"),
      note: "kǒu means “mouth”: families are counted in mouths to feed. Answer with a number and kǒu rén, like sì kǒu rén for four.",
      theirs: true,
    },
    {
      id: "t-have",
      english: "I have a younger sister",
      words: [...line("我 wǒ = I", "有 yǒu = have", "一个 yí gè = one"), blank("who")],
      note: "Chinese always says whether a brother or sister is older or younger. There’s no plain word for “sister”.",
      pick: {
        label: "Someone else",
        first: "Younger sister",
        choices: [
          relative("Younger sister", "妹妹 mèi mei = younger sister"),
          relative("Older sister", "姐姐 jiě jie = older sister", "an"),
          relative("Younger brother", "弟弟 dì di = younger brother"),
          relative("Older brother", "哥哥 gē ge = older brother", "an"),
          relative("Son", "儿子 ér zi = son"),
          relative("Daughter", "女儿 nǚ ér = daughter"),
        ],
      },
    },
    {
      id: "t-like",
      english: "I like Chinese food",
      words: [...line("我 wǒ = I", "喜欢 xǐ huan = like"), blank("what you like")],
      note: "Put anything you like after xǐhuan. Add ma to ask someone else: nǐ xǐhuan yīnyuè ma?",
      pick: {
        label: "Say something else",
        first: "Chinese food",
        choices: [
          { label: "Chinese food", english: "I like Chinese food", words: line("中国菜 zhōng guó cài = Chinese food") },
          { label: "Music", english: "I like music", words: line("音乐 yīn yuè = music") },
          { label: "Travelling", english: "I like travelling", words: line("旅行 lǚ xíng = travel") },
          { label: "Films", english: "I like watching films", words: line("看 kàn = watch", "电影 diàn yǐng = films") },
          { label: "Sport", english: "I like sport", words: line("运动 yùn dòng = sport") },
        ],
      },
    },
    {
      id: "t-really",
      english: "Really?",
      words: line("真的 zhēn de = really", "吗 ma = ?"),
      note: "The easiest way to keep someone talking. Lift your eyebrows and let them carry on.",
    },
    {
      id: "t-next",
      english: "See you next time",
      words: line("下次 xià cì = next time", "见 jiàn = see"),
      note: "Warmer than zàijiàn. It says you’d like there to be a next time.",
    },
  ],
  checks: [
    {
      id: "c-t-how",
      phrase: "t-how",
      ask: "reply",
      answers: [
        { text: "还不错，你呢？", pinyin: "hái búcuò, nǐ ne?", right: true },
        { text: "我是老师", pinyin: "wǒ shì lǎoshī" },
        { text: "四口人", pinyin: "sì kǒu rén" },
      ],
      why: "zuìjìn is “lately”. They want to know how you’ve been.",
    },
    {
      id: "c-t-work",
      phrase: "t-work",
      ask: "reply",
      answers: [
        { text: "今天很热", pinyin: "jīntiān hěn rè" },
        { text: "我有一个妹妹", pinyin: "wǒ yǒu yí gè mèimei" },
        { text: "我是学生", pinyin: "wǒ shì xuésheng", right: true },
      ],
      why: "gōngzuò is “work”, so tell them what you do.",
    },
    {
      id: "c-t-weather",
      phrase: "t-weather",
      ask: "meaning",
      answers: [{ text: "It’s raining today" }, { text: "It’s hot today", right: true }, { text: "See you next time" }],
      why: "jīntiān is “today” and rè is “hot”.",
    },
    {
      id: "c-t-family",
      phrase: "t-family",
      ask: "reply",
      answers: [
        { text: "四口人", pinyin: "sì kǒu rén", right: true },
        { text: "一位", pinyin: "yí wèi" },
        { text: "二十块", pinyin: "èrshí kuài" },
      ],
      why: "kǒu rén counts people in a family. wèi is for guests, and kuài is for money.",
    },
    {
      id: "c-t-really",
      phrase: "t-really",
      ask: "meaning",
      answers: [{ text: "How have you been?" }, { text: "I like Chinese food" }, { text: "Really?", right: true }],
      why: "zhēn de is “really”, and ma makes it a question.",
    },
  ],
  pretend: "Pretend you and {her} are sitting next to each other on a long train ride. Chat about the weather, work, family and what you each like.",
  done: "You can now keep a friendly chat going and send questions back. Next time someone asks how you are, think 还不错，你呢？ before you answer.",
  saying: "friend",
};
