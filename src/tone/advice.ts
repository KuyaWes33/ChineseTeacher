import type { Syllable } from "./judge";

type T = 1 | 2 | 3 | 4;

const TIPS: Record<T, Partial<Record<T, string>>> = {
  1: {
    2: "Your voice climbed. Start high and hold it level.",
    3: "That went low. Start higher and hold it there.",
    4: "Your voice dropped at the end. Keep holding the note.",
  },
  2: {
    1: "That stayed level. Start lower, so there’s room to rise.",
    3: "That dipped too low. Start in the middle and go straight up.",
    4: "That fell. This one climbs, like asking “huh?”",
  },
  3: {
    1: "That stayed high. Drop to the very bottom of your voice.",
    2: "That rose too soon. Go down first, and stay down longer.",
    4: "You started too high. Begin low, then go lower.",
  },
  4: {
    1: "That stayed level. Let it drop all the way down.",
    2: "That rose. Start high and fall, like a firm “No!”",
    3: "That started low. Begin higher, then drop hard.",
  },
};

export const TONE_NAMES: Record<T, string> = { 1: "level", 2: "rising", 3: "low", 4: "falling" };

/** One correction at a time: the first syllable that missed. */
export function advise(syllables: Syllable[], pinyin: string[]): { head: string; tip: string } | null {
  const i = syllables.findIndex((s) => !s.ok);
  if (i < 0) return null;
  const s = syllables[i];
  const name = TONE_NAMES[s.heard];
  return {
    head: `${s.sure ? "I heard" : "I think I heard"} a ${name} tone on ${pinyin[i]}`,
    tip: TIPS[s.expected as T][s.heard]!,
  };
}
