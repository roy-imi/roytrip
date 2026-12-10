const SCOPE = new URL(self.registration.scope);
const LEGACY_PREFIX = 'travel-pages:' + SCOPE.pathname + ':';
const CACHE_PREFIX = 'travel-pages:static:' + SCOPE.pathname + ':';
const publicCache = key => key.startsWith(CACHE_PREFIX) || (key.startsWith(LEGACY_PREFIX) && /^[a-f0-9]{16}$/.test(key.slice(LEGACY_PREFIX.length)));
const CACHE = CACHE_PREFIX + '79a11f69b37c9d50';
const scoped = (path) => new URL('./' + path.replace(/^\//, ''), SCOPE).href;
const SHELL = ["/index.html","/page-loading.css","/page-loading.js","/","/trip-template.html","/manifest.webmanifest","/resources/icon-192.png","/resources/icon-512.png","/assets/admin-CXw36-AK.js","/assets/archive-DXZYVoZJ.css","/assets/archive-YaYyQx2G.js","/assets/attachments-Ddg_CQWm.css","/assets/booking-attachments-Vc5B8Xlx.js","/assets/booking-detail-D7tAnERD.js","/assets/categories-CIXLTHKh.js","/assets/expenses-CAAFgUdb.js","/assets/finance-ui-DyM97LwD.css","/assets/index-DfN1V5lc.css","/assets/index-zfMq-fda.js","/assets/journey-map-BXPQQ509.css","/assets/journey-map-D_zazZjz.js","/assets/preload-helper-DUTjbZNf.js","/assets/refresh-feedback-Bx0shgX0.js","/assets/theme-C_lcahvN.js","/assets/theme-GAu17UWW.css","/assets/trip-document-TDe8ITSs.js","/assets/trip-planning-B-hX7DpP.js","/assets/trip-share-9O1wi35H.js","/assets/trip-share-Cq-GrN6I.css","/assets/trip-view-BMUFmfLz.css","/assets/trip-view-CiuJqs3q.js","/assets/trips-admin-D-utFdfT.js","/assets/trips-admin-DQqJRMMr.css"];
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(SHELL.map(scoped)))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          // Keep two previous public shells for tabs still using old chunks.
          keys.filter(key => publicCache(key) && key !== CACHE)
            .slice(0, -2)
            .map(key => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (!url.pathname.startsWith(SCOPE.pathname)) return;
  const path = '/' + url.pathname.slice(SCOPE.pathname.length);
  if (
    event.request.method !== 'GET' ||
    url.origin !== self.location.origin ||
    path.startsWith('/api/') ||
    path.includes('__appdeploy') ||
    path === '/sw.js' ||
    path === '/version.json' ||
    path.startsWith('/pdfjs/')
  )
    return;
  if (path === '/trip-template.html') {
    event.respondWith(
      fetch(event.request).then(async response => {
        if (!response.ok) throw new Error('Template unavailable');
        try {
          const cache = await caches.open(CACHE);
          await cache.put(scoped('/trip-template.html'), response.clone());
        } catch { /* Cache limits must not block fresh online content. */ }
        return response;
      }).catch(async () => (await caches.open(CACHE).then(cache => cache.match(scoped('/trip-template.html')))) ?? new Response('请联网后重试。', { status: 503 })),
    );
  } else if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(
        async () =>
          (await caches.open(CACHE).then(cache => cache.match(scoped('/index.html')))) ??
          new Response('请联网后重新打开手册。', { status: 503 }),
      ),
    );
  } else if (SHELL.includes(path)) {
    event.respondWith(
      caches
        .open(CACHE)
        .then(
          async (cache) =>
            (await cache.match(event.request)) ?? fetch(event.request),
        ),
    );
  } else if (/^\/assets\/[^/]+\.(?:js|mjs|css)$/.test(path)) {
    // Only public shell caches may supply older code; never private trip caches.
    const previousAsset = async () => {
      for (const key of (await caches.keys()).filter(publicCache).reverse()) {
        const saved = await (await caches.open(key)).match(event.request);
        if (saved) return saved;
      }
      return new Response('页面资源已更新，请重新加载。', {status: 503});
    };
    event.respondWith(fetch(event.request).then(response => response.ok ? response : previousAsset()).catch(previousAsset));
  }
});
