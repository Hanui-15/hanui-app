const CACHE_NAME = "hanui-v4.12";
const ASSETS = [
  "./",
  "./index.html",
  "./vocab.js",
  "./strokes.js",
  "./english.js",
  "./korean.js",
  "./japanese.js",
  "./mascot-engine.js",
  "./mascots/fox.js",
  "./mascots/panda.js",
  "./mascots/cat.js",
  "./mascots/dragon.js",
  "./manifest.json?v=4.12",
  "./apple-touch-icon.png?v=4.12",
  "./app-icon-192-v412.png",
  "./app-icon-512-v412.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const req = event.request;
  const url = new URL(req.url);
  const isHtml = req.mode === "navigate" || url.pathname === "/" || url.pathname.endsWith(".html");
  const isNetworkFirst = isHtml || url.pathname.endsWith("manifest.json");

  if (isNetworkFirst) {
    event.respondWith(
      fetch(req)
        .then((resp) => {
          if (resp && resp.status === 200) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return resp;
        })
        .catch(() => caches.match(req).then((c) => c || caches.match("./index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((resp) => {
          if (resp && resp.status === 200 && resp.type === "basic") {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return resp;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
