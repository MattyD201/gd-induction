const CACHE_NAME = "gd-induction-tabs-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./policies.html",
  "./training.html",
  "./checklist.html",
  "./manifest.json",
  "./sw.js",
  "./favicon.png",
  "./logo.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)).catch(()=>{}));
  self.skipWaiting();
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => (k !== CACHE_NAME ? caches.delete(k) : null)))));
  self.clients.claim();
});
self.addEventListener("fetch", (event) => {
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).catch(()=>caches.match("./index.html"))));
});
