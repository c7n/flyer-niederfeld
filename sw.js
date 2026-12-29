// Hält die App im Handy vor, damit sie auch ohne Netz oder VPN startet. Mit Netz gewinnt immer die neueste Fassung.
const C = 'flyer-1', FILES = ['./', './config.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), root = new URL('./', self.registration.scope).pathname;
  const key = u.pathname === root || u.pathname === root + 'index.html' ? './' : u.pathname === root + 'config.js' ? './config.js' : null;
  if (e.request.method !== 'GET' || u.origin !== location.origin || !key) return;
  e.respondWith((async () => {
    const c = await caches.open(C), stop = new AbortController, t = setTimeout(() => stop.abort(), 4000);
    try {
      const r = await fetch(u.href, { cache: 'no-cache', signal: stop.signal });
      if (!r.ok) throw 0;
      const body = await r.blob(), h = { 'content-type': r.headers.get('content-type') || 'text/html' };
      await c.put(key, new Response(body, { headers: h }));
      return new Response(body, { headers: h });
    } catch { return (await c.match(key)) || Response.error(); }
    finally { clearTimeout(t); }
  })());
});
