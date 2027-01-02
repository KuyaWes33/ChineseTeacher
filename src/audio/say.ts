import { useSyncExternalStore } from "react";
import clips from "./clips.json";
import { lineId, type Reader } from "./lines";

// Lessons play recordings. Anything else, such as what the AI partner writes,
// is read by whatever Mandarin voice the device already has.

const recorded: Record<string, { file: string; at: number[]; end: number }> = clips;
const SLOW = 0.68;

const synth = typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;

function mandarinVoice(): SpeechSynthesisVoice | null {
  const all = synth?.getVoices() ?? [];
  const zh = all.filter((v) => /^(zh[-_](CN|Hans)|cmn)/i.test(v.lang) && !/HK|yue|cantonese/i.test(v.lang + v.name));
  const liked = /natural|premium|enhanced|xiaoxiao|tingting|google/i;
  return zh.find((v) => liked.test(v.name)) ?? zh[0] ?? all.find((v) => /^zh[-_]TW/i.test(v.lang)) ?? null;
}

const listeners = new Set<() => void>();
const changed = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => (listeners.add(l), () => void listeners.delete(l));

type VoiceState = "looking" | "ready" | "none";
let state: VoiceState = mandarinVoice() ? "ready" : synth ? "looking" : "none";
const settle = (next: VoiceState) => {
  if (state === next) return;
  state = next;
  changed();
};
if (synth) {
  synth.addEventListener?.("voiceschanged", () => settle(mandarinVoice() ? "ready" : "none"));
  // Some browsers never announce their voices, so stop waiting after a moment.
  setTimeout(() => settle(mandarinVoice() ? "ready" : "none"), 2000);
}

/** Whether the device has its own Mandarin voice, for lines that aren't recorded. */
export const useVoice = () => useSyncExternalStore(subscribe, () => state);
/** Whether this line can be heard at all. */
export const useCanSay = (text: string) => useVoice() === "ready" || lineId(text) in recorded;

/** The line being played and which of its syllables is sounding, so the page can light it up. */
let speaking: { id: string; syllable: number } | null = null;
const light = (next: typeof speaking) => {
  if (speaking?.id === next?.id && speaking?.syllable === next?.syllable) return;
  speaking = next;
  changed();
};
export const useSpeaking = () => useSyncExternalStore(subscribe, () => speaking);

// One player for everything: phones only let sound start later if the same player was first started by a tap.
const player = typeof Audio === "undefined" ? null : new Audio();
let stop: (() => void) | null = null;

/** Says a line. Resolves to true once it has been heard to the end, and false if it was cut off. */
export function say(text: string, slow = false, reader: Reader = "teacher"): Promise<boolean> {
  hush();
  const id = lineId(text, reader);
  const clip = recorded[id];
  return new Promise((resolve) => {
    let frame = 0;
    const finish = (heard: boolean) => {
      if (stop !== cutOff) return;
      stop = null;
      cancelAnimationFrame(frame);
      light(null);
      resolve(heard);
    };
    const cutOff = () => {
      finish(false);
      player?.pause();
      synth?.cancel();
    };
    stop = cutOff;

    const readByDevice = () => {
      const voice = mandarinVoice();
      if (stop !== cutOff) return;
      if (!synth || !voice) return finish(false);
      const line = new SpeechSynthesisUtterance(text);
      line.voice = voice;
      line.lang = voice.lang;
      line.rate = slow ? 0.55 : 0.9;
      line.onend = () => finish(true);
      line.onerror = () => finish(false);
      synth.speak(line);
    };
    if (!clip || !player) return readByDevice();

    player.src = `${import.meta.env.BASE_URL}voice/${clip.file}`;
    player.defaultPlaybackRate = player.playbackRate = slow ? SLOW : 1;
    player.onended = () => finish(true);
    player.play().then(() => {
      const follow = () => {
        if (stop !== cutOff) return;
        const t = player.currentTime;
        light(t < clip.end ? { id, syllable: clip.at.findLastIndex((at) => at <= t) } : null);
        frame = requestAnimationFrame(follow);
      };
      follow();
    }, readByDevice);
  });
}

export const hush = () => stop?.();
