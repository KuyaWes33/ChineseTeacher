import { useSyncExternalStore } from "react";

// Stand-in teacher voice: whatever Mandarin voice the device already has.
// Recorded phrases can replace this later without touching the screens.

const synth = typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;

function mandarinVoice(): SpeechSynthesisVoice | null {
  const all = synth?.getVoices() ?? [];
  const zh = all.filter((v) => /^(zh[-_](CN|Hans)|cmn)/i.test(v.lang) && !/HK|yue|cantonese/i.test(v.lang + v.name));
  const liked = /natural|premium|enhanced|xiaoxiao|tingting|google/i;
  return zh.find((v) => liked.test(v.name)) ?? zh[0] ?? all.find((v) => /^zh[-_]TW/i.test(v.lang)) ?? null;
}

type VoiceState = "looking" | "ready" | "none";
let state: VoiceState = mandarinVoice() ? "ready" : synth ? "looking" : "none";
const listeners = new Set<() => void>();
const settle = (next: VoiceState) => {
  if (state === next) return;
  state = next;
  listeners.forEach((l) => l());
};
if (synth) {
  synth.addEventListener?.("voiceschanged", () => settle(mandarinVoice() ? "ready" : "none"));
  // Some browsers never announce their voices, so stop waiting after a moment.
  setTimeout(() => settle(mandarinVoice() ? "ready" : "none"), 2000);
}

export const useVoice = () =>
  useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => state,
  );

export function say(hanzi: string, slow = false) {
  const voice = mandarinVoice();
  if (!synth || !voice) return;
  synth.cancel();
  const line = new SpeechSynthesisUtterance(hanzi);
  line.voice = voice;
  line.lang = voice.lang;
  line.rate = slow ? 0.55 : 0.9;
  synth.speak(line);
}

export const hush = () => synth?.cancel();
