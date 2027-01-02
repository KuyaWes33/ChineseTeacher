import { useSyncExternalStore } from "react";
import latest from "./content/news.json";

// Everything about being an app on a phone: whether it is installed, installing it, and updating it.

export type News = { id: number; title: string; items: string[] };
type InstallEvent = Event & { prompt: () => Promise<unknown>; userChoice: Promise<{ outcome: string }> };

const listeners = new Set<() => void>();
const changed = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => (listeners.add(l), () => void listeners.delete(l));

/** Opened from its own icon, not in a browser tab. */
export const installed = () =>
  matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches || (navigator as { standalone?: boolean }).standalone === true;

export type Device = { kind: "iphone" | "ipad" | "android" | "computer"; /** Inside another app, such as Messenger, which can't install anything. */ inApp: boolean };
export function readDevice(agent: string, touchPoints: number): Device {
  const named = /FBAN|FBAV|Instagram|Line\/|MicroMessenger|TikTok|musical_ly|Bytedance|Snapchat|Twitter|LinkedInApp|GSA\//i.test(agent);
  if (/Android/i.test(agent)) return { kind: "android", inApp: named || /; wv\)/.test(agent) };
  // An iPad says it is a Mac, but Macs have no touch screen.
  const kind = /iPhone|iPod/.test(agent) ? "iphone" : /iPad/.test(agent) || (/Macintosh/.test(agent) && touchPoints > 1) ? "ipad" : "computer";
  return { kind, inApp: kind !== "computer" && (named || !/Safari\//.test(agent)) };
}

// Android's browser offers its own install box. It is caught here and shown when our button is pressed.
let offer: InstallEvent | null = null;
let justInstalled = false;
addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  offer = e as InstallEvent;
  changed();
});
addEventListener("appinstalled", () => {
  justInstalled = true;
  changed();
});
export const useOffer = () => useSyncExternalStore(subscribe, () => offer);
export const useJustInstalled = () => useSyncExternalStore(subscribe, () => justInstalled);
export async function install() {
  const asked = offer;
  // Each offer can only be used once. The browser makes another if they say no.
  offer = null;
  await asked?.prompt();
  changed();
}

const SEEN = "chinese-teacher/news";
const newest = (news: News[]) => Math.max(0, ...news.map((n) => n.id));
/** What has changed since they last looked. */
export const unseen = (news: News[], seen: number) => news.filter((n) => n.id > seen);

let seen = newest(latest);
try {
  const stored = Number(localStorage.getItem(SEEN));
  if (stored) seen = stored;
  // Nothing is new to someone who has just arrived.
  else localStorage.setItem(SEEN, String(seen));
} catch {
  // Nothing can be remembered, so don't show the same news every time.
}

export type Update = { news: News[]; /** A newer version is ready, and this starts it. Without it, they already have it. */ start?: () => void };
const arrived = unseen(latest, seen);
let update: Update | null = arrived.length ? { news: arrived } : null;
export const useUpdate = () => useSyncExternalStore(subscribe, () => update);

export function readNews() {
  if (!update) return;
  seen = Math.max(seen, newest(update.news));
  try {
    localStorage.setItem(SEEN, String(seen));
  } catch {
    // They may see it once more.
  }
  const { start } = update;
  update = null;
  changed();
  start?.();
}

async function offerUpdate(worker: ServiceWorker) {
  const news = await fetch(`/news.json?${Date.now()}`, { cache: "no-store" })
    .then((r) => r.json() as Promise<News[]>)
    .catch(() => []);
  update = {
    news: unseen(news, seen),
    start: () => {
      const reload = () => location.reload();
      navigator.serviceWorker.addEventListener("controllerchange", reload, { once: true });
      worker.postMessage("update");
      // In case the phone never says it has switched over.
      setTimeout(reload, 4000);
    },
  };
  changed();
}

export async function watchForUpdates() {
  const workers = navigator.serviceWorker;
  if (!workers) return;
  const registration = await workers.register("/sw.js", { updateViaCache: "none" }).catch(() => null);
  if (!registration) return;
  // With nothing running yet this is the first visit, not an update.
  const ready = (w: ServiceWorker | null) => w && workers.controller && void offerUpdate(w);
  ready(registration.waiting);
  registration.addEventListener("updatefound", () => {
    const w = registration.installing;
    w?.addEventListener("statechange", () => w.state === "installed" && ready(w));
  });
  // Phones keep apps open for days, so look again each time it comes back to the front.
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) registration.update().catch(() => {});
  });
}
