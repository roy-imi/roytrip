const SCOPE = new URL(self.registration.scope);
const CACHE_PREFIX = 'travel-pages:' + SCOPE.pathname + ':';
const CACHE = CACHE_PREFIX + '7bcc239b38d023f7';
const scoped = (path) => new URL('./' + path.replace(/^\//, ''), SCOPE).href;
const SHELL = ["/index.html","/","/trip-template.html","/manifest.webmanifest","/resources/icon-192.png","/resources/icon-512.png","/assets/admin-C0-2Dw0B.js","/assets/archive-CF63zd-g.js","/assets/archive-DJW0xWGk.css","/assets/attachments-C3nAsgKB.css","/assets/booking-attachments-TQf-hZJs.js","/assets/booking-detail-CB4TGSte.js","/assets/categories-D5l0mZoj.js","/assets/expenses-DhW6BI5F.js","/assets/finance-DQxZUCJ9.js","/assets/finance-ui-C82rPIE5.css","/assets/index-Bgqy0tXD.css","/assets/index-Dkg4Movz.js","/assets/journey-map-BtywpBpU.js","/assets/journey-map-C79XZYyC.css","/assets/preload-helper-DUTjbZNf.js","/assets/theme-DrzX5kCm.js","/assets/theme-lRyuvSgW.css","/assets/transport-D4fPLsoU.js","/assets/trip-document-CwzpT_eI.js","/assets/trip-planning-CqsYZohq.js","/assets/trip-share-DH_At4b8.js","/assets/trip-view-BbBRgSiX.js","/assets/trip-view-D-5FHLlY.css","/assets/trips-admin-CHLO2Moy.js","/assets/trips-admin-DPhAPype.css"];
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

