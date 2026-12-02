import { withBase } from '../lib/site';

// A new cache name on each build lets the next visit drop the old copies.
const CACHE = `khusboo-${Date.now()}`;
const START = withBase('');

const worker = `
const CACHE = ${JSON.stringify(CACHE)};
const START = ${JSON.stringify(START)};

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.add(START)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((key) => key.startsWith('khusboo-') && key !== CACHE).map((key) => caches.delete(key))))
    .then(() => self.clients.claim()));
});

const save = (request, response) => {
  // Clone now: the page reads the body as soon as the response returns.
  if (response.ok) {
    const copy = response.clone();
    caches.open(CACHE).then((cache) => cache.put(request, copy));
  }
  return response;
};

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  // The booking engine, WhatsApp and Razorpay must always be live, so the worker only handles this site's files.
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  if (request.mode === 'navigate') {
    // Pages come from the network first, so a new trip or fix shows at once. The copy is for offline use.
    event.respondWith(fetch(request).then((response) => save(request, response))
      .catch(() => caches.match(request).then((hit) => hit || caches.match(START))));
    return;
  }
  // Other files change only with a new build, and each build starts a new cache, so a saved copy is right.
  event.respondWith(caches.match(request).then((hit) => hit || fetch(request).then((response) => save(request, response))));
});
`;

export const GET = () => new Response(worker, { headers: { 'Content-Type': 'text/javascript' } });
