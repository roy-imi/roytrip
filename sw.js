const SCOPE = new URL(self.registration.scope);
const CACHE_PREFIX = 'travel-pages:' + SCOPE.pathname + ':';
const CACHE = CACHE_PREFIX + 'ea146483aa3db9e0';
const scoped = (path) => new URL('./' + path.replace(/^\//, ''), SCOPE).href;
const SHELL = ["/index.html","/page-loading.css","/page-loading.js","/","/trip-template.html","/manifest.webmanifest","/resources/icon-192.png","/resources/icon-512.png","/assets/admin-CVHrwt7K.js","/assets/archive-BjGmqC9D.js","/assets/archive-DJW0xWGk.css","/assets/attachments-C3nAsgKB.css","/assets/booking-attachments-A7Uoh5Tm.js","/assets/booking-detail-LK9cGXpV.js","/assets/categories-DsRNpjh_.js","/assets/expenses-B5czBkJ9.js","/assets/finance-DQxZUCJ9.js","/assets/finance-ui-DVRMaL5O.css","/assets/index-CPlXjb_j.js","/assets/index-KljR18Fd.css","/assets/journey-map-Bvv3c3wy.js","/assets/journey-map-C79XZYyC.css","/assets/preload-helper-DUTjbZNf.js","/assets/refresh-feedback-Bx0shgX0.js","/assets/theme-BPi9hkYe.js","/assets/theme-CCJponS3.css","/assets/trip-document-BL5mcMKb.js","/assets/trip-planning-poTwJxRB.js","/assets/trip-share-CpgC1mmT.js","/assets/trip-view-D-5FHLlY.css","/assets/trip-view-D57dK6PC.js","/assets/trips-admin-DqbiIxIQ.js","/assets/trips-admin-onFFEbsV.css"];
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
          keys
            .filter(
              (key) =>
                key.startsWith(CACHE_PREFIX) && key !== CACHE,
            )
            .map((key) => caches.delete(key)),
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
  }
});

