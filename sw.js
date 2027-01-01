/* RETIRED: this file only exists to remove the old "keep a copy of the site" helper from phones that already have it.
   After it runs once, nothing is cached by the browser except what GitHub itself allows, so visitors always get the latest site. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  try { for (const k of await caches.keys()) await caches.delete(k); } catch (_) {}
  try { await self.registration.unregister(); } catch (_) {}
  try { const cs = await self.clients.matchAll({ type: "window" }); cs.forEach(c => { try { const u = new URL(c.url); u.searchParams.set("fresh", Date.now()); c.navigate(u.href); } catch (_) {} }); } catch (_) {}
})()));
