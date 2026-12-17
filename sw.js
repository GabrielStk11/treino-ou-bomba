// Treino ou Bomba: funciona offline. Abre na hora pelo cache e atualiza em segundo plano.
const CACHE = "tob-97d187cb89";
const FILES = ["./", "index.html", "local.js", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png", "icon-maskable-512.png",
  "barlow-condensed-latin-600-normal.woff2","barlow-condensed-latin-700-normal.woff2","barlow-condensed-latin-800-normal.woff2","inter-latin-400-normal.woff2","inter-latin-500-normal.woff2","inter-latin-600-normal.woff2","inter-latin-700-normal.woff2"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(req, { ignoreSearch: true });
    const net = fetch(req).then((r) => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
