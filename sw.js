/* Caches the site after the first visit so it opens fast (and survives a weak signal).
   Pages & code: network first (so your updates always arrive), cache as fallback.
   Fonts, photos, music: cache first. Videos stream normally (they use range requests). */
const V = "bday-v1";
const CORE = ["./", "index.html", "content.js",
  "fonts/cormorant-garamond-latin-500-normal.woff2", "fonts/cormorant-garamond-latin-600-normal.woff2", "fonts/cormorant-garamond-latin-500-italic.woff2",
  "fonts/jost-latin-400-normal.woff2", "fonts/jost-latin-500-normal.woff2", "fonts/jost-latin-600-normal.woff2", "fonts/pinyon-script-latin-400-normal.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => Promise.allSettled(CORE.map(u => c.add(u)))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || r.headers.has("range") || u.origin !== location.origin) return;
  const code = r.mode === "navigate" || /\.(html|js)$/.test(u.pathname) || u.pathname.endsWith("/");
  if (code) {
    e.respondWith(new Promise(res => {
      const t = setTimeout(() => caches.match(r, { ignoreSearch: true }).then(m => m && res(m)), 3500);
      fetch(r).then(n => { clearTimeout(t); const cp = n.clone(); caches.open(V).then(c => c.put(r, cp)); res(n); })
        .catch(() => { clearTimeout(t); caches.match(r, { ignoreSearch: true }).then(m => res(m || Response.error())); });
    }));
  } else {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(n => { if (n.ok && n.type === "basic") { const cp = n.clone(); caches.open(V).then(c => c.put(r, cp)); } return n; })));
  }
});
