/* Soulsborne Boss Tracker — service worker
   Caches the app so it opens offline after the first visit.
   It never touches your progress: that lives in localStorage, which this file does not read or write.

   When you publish changes, bump VERSION so every installed copy refreshes its cached files. */
const VERSION = '3.0.0';
const PREFIX = 'sbt-shell-';            // only caches with this prefix are ever deleted
const CACHE = PREFIX + VERSION;
const INDEX = './index.html';
const SHELL = [
  './',
  INDEX,
  './manifest.webmanifest',
  './icons/favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(SHELL.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    event.respondWith(pageNetworkFirst(event));
  } else {
    event.respondWith(assetCacheFirst(event));
  }
});

// The page: try the network first so a fresh deploy shows up straight away,
// but fall back to the cached copy when offline or when the network is very slow.
async function pageNetworkFirst(event) {
  const cache = await caches.open(CACHE);
  const cached = (await cache.match(INDEX)) || (await cache.match('./'));
  const network = fetch(event.request).then((res) => {
    if (res && res.ok && res.type === 'basic' && isAppPage(event.request.url)) keepAlive(event, cache.put(INDEX, res.clone()));
    return res;
  });
  if (!cached) return network;
  try {
    return await withTimeout(network, 4000);
  } catch (err) {
    network.catch(() => {});
    return cached;
  }
}

// Icons and the manifest: serve from cache instantly, refresh in the background.
async function assetCacheFirst(event) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(event.request, { ignoreSearch: true });
  const network = fetch(event.request).then((res) => {
    if (res && res.ok && res.type === 'basic') keepAlive(event, cache.put(event.request, res.clone()));
    return res;
  });
  if (hit) {
    event.waitUntil(network.catch(() => {}));
    return hit;
  }
  return network;
}

// Keep the worker alive until a cache write finishes (ignored if the event has already settled).
function keepAlive(event, promise) {
  promise.catch(() => {});
  try { event.waitUntil(promise); } catch (e) { /* event finished; the write still completes */ }
}

function isAppPage(href) {
  const scope = self.registration.scope;
  const clean = href.split('#')[0].split('?')[0];
  return clean === scope || clean === scope + 'index.html';
}

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms);
    promise.then((v) => { clearTimeout(timer); resolve(v); }, (e) => { clearTimeout(timer); reject(e); });
  });
}
