// Cours EP-40 hors ligne. Ne touche qu'aux caches « ep40- » : l'app de philo partage le même domaine.
const CACHE = "ep40-v1";
const FILES = ["./", "index.html", "style.css", "fonts.css", "cours.js", "app.js", "manifest.json", "fonts/archivo-latin-400-normal.woff2", "fonts/archivo-latin-500-normal.woff2", "fonts/archivo-latin-600-normal.woff2", "fonts/archivo-latin-800-normal.woff2", "fonts/ibm-plex-mono-latin-500-normal.woff2", "fonts/ibm-plex-mono-latin-600-normal.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("ep40-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// Répond depuis le cache tout de suite et le rafraîchit en arrière-plan : une mise à jour apparaît à l'ouverture suivante.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const reseau = fetch(e.request, { cache: "no-cache" }).then(async r => { if (r.ok) await (await caches.open(CACHE)).put(e.request, r.clone()); return r; });
  e.waitUntil(reseau.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || reseau));
});
