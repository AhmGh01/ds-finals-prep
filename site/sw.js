/* DS Finals Prep — offline cache. VERSION changes with every build, which replaces the old cache. */
const VERSION = 'dsprep-20261116-b95d71a';
const RUNTIME = 'dsprep-runtime';
const SLIDES = 'dsprep-slides';   // slide pictures: kept across site updates; a file leaves only when the site no longer lists it
const CORE = ["./", "config.js", "manifest.webmanifest", "data/index.json", "data/c/DS550.92565b3edf.z.bin", "data/c/DS610.a237aaa4d8.z.bin", "data/c/DS620.94d45feab8.z.bin", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon.svg", "icons/maskable-512.png"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION && k !== RUNTIME && k !== SLIDES).map((k) => caches.delete(k)))).then(() => self.clients.claim()).then(pruneSlides));
});
function pruneSlides() {   // slide files have their content in their name: whatever the new index does not list is an old copy
  return caches.open(VERSION).then((c) => c.match('data/index.json')).then((r) => (r ? r.json() : null)).then((idx) => {
    if (!idx || !idx.courses) return;
    const keep = new Set();
    idx.courses.forEach((c) => { const s = c.slides; if (!s) return; keep.add(s.x.z); keep.add(s.x.r); Object.keys(s.mods).forEach((m) => { keep.add(s.mods[m].t); s.mods[m].c.forEach((f) => keep.add(f)); }); });
    return caches.open(SLIDES).then((c) => c.keys().then((ks) => Promise.all(ks.filter((k) => { const m = /\/(data\/s\/[^/?]+)$/.exec(new URL(k.url).pathname); return !m || !keep.has(m[1]); }).map((k) => c.delete(k)))));
  }).catch(() => {});
}
function fresh(req, fallbackUrl) {
  return new Promise((resolve) => {
    let done = false;
    const fromCache = () => caches.match(req, { ignoreSearch: true }).then((r) => r || (fallbackUrl ? caches.match(fallbackUrl) : null));
    const timer = setTimeout(() => fromCache().then((r) => { if (r && !done) { done = true; resolve(r); } }), 4000);
    fetch(req).then((res) => {
      if (res && res.ok && !res.redirected) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
      if (!done) { done = true; clearTimeout(timer); resolve(res); }
    }).catch(() => fromCache().then((r) => { if (!done) { done = true; clearTimeout(timer); resolve(r || Response.error()); } }));
  });
}
function cached(req, store) {
  return caches.match(req).then((r) => r || fetch(req).then((res) => {
    if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(store || VERSION).then((c) => c.put(req, copy)); }
    return res;
  }));
}
function revalidate(req) {
  return caches.open(RUNTIME).then((c) => c.match(req).then((hit) => {
    const net = fetch(req).then((res) => { if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
}
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    if (req.mode === 'navigate') return e.respondWith(fresh(req, './'));
    if (/\/(config\.js|data\/index\.json|manifest\.webmanifest)$/.test(url.pathname)) return e.respondWith(fresh(req));
    if (/\/(data\/c|data\/x|icons)\//.test(url.pathname)) return e.respondWith(cached(req));
    if (/\/data\/s\//.test(url.pathname)) return e.respondWith(cached(req, SLIDES));
    return;
  }
  if ((url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/')) || url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    return e.respondWith(revalidate(req));
  }
});
