const SCOPE = new URL(self.registration.scope);
const LEGACY_PREFIX = 'travel-pages:' + SCOPE.pathname + ':';
const CACHE_PREFIX = 'travel-pages:static:' + SCOPE.pathname + ':';
const publicCache = key => key.startsWith(CACHE_PREFIX) || (key.startsWith(LEGACY_PREFIX) && /^[a-f0-9]{16}$/.test(key.slice(LEGACY_PREFIX.length)));
const CACHE = CACHE_PREFIX + 'b302d847bacbc04d';
const scoped = (path) => new URL('./' + path.replace(/^\//, ''), SCOPE).href;
const SHELL = ["/index.html","/page-loading.css","/page-loading.js","/","/trip-template.html","/manifest.webmanifest","/resources/icon-192.png","/resources/icon-512.png","/assets/admin-Z_OFIo2k.js","/assets/archive-Ch-iZKdE.js","/assets/archive-DXZYVoZJ.css","/assets/attachments-C3nAsgKB.css","/assets/booking-attachments-ClXZyJXR.js","/assets/booking-detail-WTj7MrGj.js","/assets/categories-Bp-f3pnj.js","/assets/expenses-Drx69i5n.js","/assets/finance-DQxZUCJ9.js","/assets/finance-ui-DbQeFecF.css","/assets/index-DCOIRUMU.js","/assets/index-ZDeZUpKp.css","/assets/journey-map-BU8FF1kL.css","/assets/journey-map-BeP52d-J.js","/assets/preload-helper-DUTjbZNf.js","/assets/refresh-feedback-Bx0shgX0.js","/assets/theme-DQBfXh4K.js","/assets/theme-JcMDmdm3.css","/assets/trip-document-CLeUMY2O.js","/assets/trip-planning-DtZ450l7.js","/assets/trip-share-BOcgnc3K.js","/assets/trip-share-Cq-GrN6I.css","/assets/trip-view-D-5FHLlY.css","/assets/trip-view-sowVfT-H.js","/assets/trips-admin-BH8O3jhQ.js","/assets/trips-admin-BvYelW4c.css"];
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
