const CACHE = "shoppin-v3";
const FILES = ["./", "index.html", "script.js", "style.css",
               "manifest.json", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
    self.skipWaiting();
    e.waitUntil(caches.open(CACHE).then(c =>
        c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))));
});

self.addEventListener("activate", e => {
    e.waitUntil(caches.keys().then(keys => Promise.all(
        keys.filter(k => k.startsWith("shoppin-") && k !== CACHE)
            .map(k => caches.delete(k)))));
});

self.addEventListener("fetch", e => {
    e.respondWith(caches.open(CACHE)
        .then(c => c.match(e.request))
        .then(r => r || fetch(e.request)));
});
