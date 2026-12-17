const SCOPE = new URL(self.registration.scope);
const LEGACY_PREFIX = 'travel-pages:' + SCOPE.pathname + ':';
const CACHE_PREFIX = 'travel-pages:static:' + SCOPE.pathname + ':';
const publicCache = key => key.startsWith(CACHE_PREFIX) || (key.startsWith(LEGACY_PREFIX) && /^[a-f0-9]{16}$/.test(key.slice(LEGACY_PREFIX.length)));
const CACHE = CACHE_PREFIX + 'a5e3728d8c692f49';
const scoped = (path) => new URL('./' + path.replace(/^\//, ''), SCOPE).href;
const SHELL = ["/index.html","/journey-map.html","/page-loading.css","/page-loading.js","/","/trip-template.html","/manifest.webmanifest","/resources/icon-192.png","/resources/icon-512.png","/assets/admin-OfGRa_i5.js","/assets/archive-D9eWT9NZ.js","/assets/archive-DEd8cO8l.css","/assets/attachments-Ddg_CQWm.css","/assets/booking-detail-CZUQ0Ajd.js","/assets/categories-CGfH6ma5.js","/assets/expense-draft-B-PGB_uY.js","/assets/expenses-8I_miTCf.js","/assets/finance-ui-CjyY4PQ-.css","/assets/index-DQ77oAge.js","/assets/index-FLZNRpcz.css","/assets/journey-map-DzX4eh3n.js","/assets/journey-map-kwuBO3EC.css","/assets/map-document-3yq38PSB.js","/assets/participants-Ct-WL16X.js","/assets/preload-helper-DUTjbZNf.js","/assets/refresh-feedback-Bx0shgX0.js","/assets/theme-8eqkwRAU.js","/assets/theme-GAu17UWW.css","/assets/trip-document-CawAZUcB.js","/assets/trip-planning-BYAh9bNN.css","/assets/trip-planning-dKIIKsPU.js","/assets/trips-admin-C0cCreg_.js","/assets/trips-admin-nwaCmQZV.css"];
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
    const destination = scoped(path === '/' ? '/index.html' : path);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    event.respondWith(
      fetch(event.request, { signal: controller.signal }).then(response => {
        if (!response.ok) throw new Error('Page unavailable');
        return response;
      }).catch(async () => {
        // A map (or another page) must never receive the handbook's HTML.
        const saved = await caches.open(CACHE).then(cache => cache.match(destination)).catch(() => undefined);
        return saved ?? new Response('页面暂时无法加载，请联网后重试。', {
          status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      }).finally(() => clearTimeout(timeout)),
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
