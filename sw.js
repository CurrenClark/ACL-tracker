// ACL Recovery Tracker - Service Worker
// Caches the app shell + CDN deps for offline use

const CACHE_VERSION = 'acl-v1';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  // CDN deps (React, Babel)
  'https://unpkg.com/react@18/umd/react.production.min.js',
  'https://unpkg.com/react-dom@18/umd/react-dom.production.min.js',
  'https://unpkg.com/@babel/standalone/babel.min.js',
  // Fonts (best-effort)
  'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=IBM+Plex+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500;600&display=swap',
];

// Install: cache the app shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(APP_SHELL.map(url => new Request(url, { mode: 'no-cors' }))))
      .catch(() => {})  // best-effort; don't fail install if some CDN miss
      .then(() => self.skipWaiting())
  );
});

// Activate: clear old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Fetch: cache-first for everything (it's an offline-first app)
self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Don't cache POST etc.
  if (request.method !== 'GET') return;

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;

      return fetch(request).then((response) => {
        // Only cache valid responses
        if (response && (response.status === 200 || response.type === 'opaque')) {
          const clone = response.clone();
          caches.open(CACHE_VERSION).then(c => c.put(request, clone)).catch(() => {});
        }
        return response;
      }).catch(() => {
        // Offline + not cached: return the index for navigation requests so SPA still loads
        if (request.mode === 'navigate') {
          return caches.match('./index.html');
        }
      });
    })
  );
});
