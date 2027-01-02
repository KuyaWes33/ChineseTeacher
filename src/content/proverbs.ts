import { line } from "./build";
import type { Proverb } from "./types";

/**
 * Real, well-known sayings only. They are written by hand, not made up by an AI as you go,
 * because an AI can invent proverbs that no Chinese speaker has ever heard.
 * Each needs a drawing with the same id in src/ui/drawings.tsx.
 */
export const PROVERBS: Proverb[] = [
  {
    id: "start",
    lines: [line("千里 qiān lǐ = a thousand miles", "之行 zhī xíng = the journey of"), line("始于 shǐ yú = starts from", "足下 zú xià = under your feet")],
    means: "However long the journey, it begins with one step.",
    when: "Someone is put off by how big a job looks. Learning Chinese, for example.",
    story: "It comes from Laozi’s Dao De Jing, written well over 2,000 years ago.",
  },
  {
    id: "food",
    lines: [line("民 mín = the people", "以食 yǐ shí = take food", "为天 wéi tiān = as heaven")],
    means: "Nothing matters more to people than food.",
    when: "Dinner has to come first, or you want an excuse for ordering one more dish.",
    story: "An adviser said it to a future emperor over 2,000 years ago: hold on to the grain stores, because people follow whoever can feed them.",
  },
  {
    id: "village",
    lines: [line("入乡 rù xiāng = enter the village", "随俗 suí sú = follow its customs")],
    means: "When you’re somewhere new, do things the way people there do.",
    like: "When in Rome, do as the Romans do.",
    when: "You try something the local way, like hot water with dinner. It’s a friendly thing to say about yourself.",
  },
  {
    id: "snake",
    lines: [line("画蛇 huà shé = draw a snake", "添足 tiān zú = add feet")],
    means: "Adding more can spoil something that was already finished.",
    when: "Someone won’t leave a good thing alone.",
    story: "A few men raced to draw a snake, with a cup of wine for the winner. The fastest had time left over, so he gave his snake feet. Snakes don’t have feet, so he lost the wine.",
  },
  {
    id: "cow",
    lines: [line("对牛 duì niú = to a cow", "弹琴 tán qín = play the zither")],
    means: "You’re wasting your best on someone who can’t appreciate it.",
    like: "Casting pearls before swine.",
    when: "You’ve explained it three times and still get a blank look. It calls the listener a cow, so keep it for close friends.",
    story: "A musician played a beautiful piece to a cow. The cow went on eating grass.",
  },
  {
    id: "horse",
    lines: [line("塞翁 sài wēng = the old man at the border", "失马 shī mǎ = loses his horse")],
    means: "Bad luck can turn out to be good luck. You can’t tell yet.",
    like: "A blessing in disguise.",
    when: "A friend has bad news, like a missed train or a job that didn’t work out.",
    story: "His horse ran away, then came home with a better one. His son rode it, fell and broke his leg. Then war came, and the son was spared from fighting.",
  },
  {
    id: "frog",
    lines: [line("井底 jǐng dǐ = bottom of the well", "之 zhī = of", "蛙 wā = frog")],
    means: "Someone who takes their small patch of sky for the whole world.",
    when: "Someone is sure of themselves but hasn’t seen much. It’s also a good reason to travel: nobody wants to be the frog.",
    story: "A frog boasted to a sea turtle about his fine well. Then the turtle told him about the sea.",
  },
  {
    id: "see",
    lines: [line("百闻 bǎi wén = hear a hundred times", "不如 bù rú = isn’t as good as", "一见 yí jiàn = see once")],
    means: "Seeing it once beats hearing about it a hundred times.",
    like: "Seeing is believing.",
    when: "You finally stand in front of something you’ve only heard about.",
    story: "An old general said it when his emperor asked how to fight a distant war: let me go and look first.",
  },
  {
    id: "sheep",
    lines: [line("亡羊 wáng yáng = lose a sheep", "补牢 bǔ láo = mend the pen")],
    means: "Something has gone wrong, but it isn’t too late to fix it.",
    like: "Better late than never.",
    when: "Someone has made a mistake and is putting it right.",
    story: "A farmer lost a sheep through a hole in the pen and did nothing. The next night he lost another. Then he mended the hole, and lost no more.",
  },
  {
    id: "stone",
    lines: [line("滴水 dī shuǐ = dripping water", "穿石 chuān shí = goes through stone")],
    means: "Small efforts get through anything if you keep them up.",
    when: "Someone is making slow progress and feels like giving up.",
  },
  {
    id: "crowd",
    lines: [line("人山 rén shān = mountains of people", "人海 rén hǎi = seas of people")],
    means: "The place is packed.",
    when: "You’re at the Great Wall on a public holiday, or any station at Chinese New Year.",
  },
  {
    id: "gift",
    lines: [line("礼轻 lǐ qīng = the gift is light", "情意 qíng yì = the feeling", "重 zhòng = is heavy")],
    means: "A small present can carry a lot of affection.",
    like: "It’s the thought that counts.",
    when: "You hand over a small gift, or thank someone for one.",
    story: "In the folk tale, a messenger was taking a swan to the emperor. It flew away, so he gave the emperor the one feather it left behind.",
  },
  {
    id: "shops",
    lines: [line("货 huò = goods", "比 bǐ = compare", "三家 sān jiā = three shops")],
    means: "Look at a few places before you buy.",
    like: "Shop around.",
    when: "You or a friend is about to pay the first price you hear. It works for hotels and phones as much as hats.",
  },
  {
    id: "learn",
    lines: [line("活到老 huó dào lǎo = live until you’re old"), line("学到老 xué dào lǎo = learn until you’re old")],
    means: "There’s always more to learn, at any age.",
    when: "Someone says they’re too old to start something new.",
  },
  {
    id: "friend",
    lines: [line("有朋 yǒu péng = to have a friend", "自远方来 zì yuǎn fāng lái = come from far away"), line("不亦 bú yì = isn’t it", "乐乎 lè hū = a joy")],
    means: "What a joy it is when a friend comes from far away.",
    when: "Someone welcomes a guest. As a visitor, you may hear it in a toast.",
    story: "It’s from the opening lines of the Analects, the sayings of Confucius.",
  },
];

/** The same one all day, and a new one tomorrow. */
export const todays = (now = new Date()) =>
  PROVERBS[Math.floor((now.getTime() - now.getTimezoneOffset() * 60_000) / 86_400_000) % PROVERBS.length];
