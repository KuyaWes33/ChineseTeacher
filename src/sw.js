// Keeps a copy of the app on the phone, so it opens fast, and notices when there is a newer one.
// vite.config.ts fills in the two blanks at build time. Recordings aren't kept: iPhones ask for
// sound in slices, which a saved copy can't answer.
const CACHE = "app-__VERSION__";
const FILES = __FILES__;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))));
});
self.addEventListener("activate", (e) => {
  const old = (names) => names.filter((n) => n.startsWith("app-") && n !== CACHE);
  e.waitUntil(caches.keys().then((names) => Promise.all(old(names).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
// A new version waits until the learner presses "Update now", so it never cuts off a call.
self.addEventListener("message", (e) => {
  if (e.data === "update") self.skipWaiting();
});
self.addEventListener("fetch", (e) => {
  const { request } = e;
  if (request.method !== "GET" || new URL(request.url).origin !== location.origin) return;
  const wanted = request.mode === "navigate" ? "./" : request;
  if (wanted !== "./" && !FILES.includes("." + new URL(request.url).pathname)) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(wanted)).then((saved) => saved ?? fetch(request)));
});
