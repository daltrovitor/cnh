// Hello World
// Service Worker Oficial: CNH do Brasil
// Cache offline para garantir disponibilidade dos documentos mesmo sem internet.

const CACHE_NAME = "cnh-brasil-pwa-v4";
const ASSETS_TO_CACHE = [
  "/",
  "/app-icon-brasil.png",
  "/driver-bg-clean.png",
  "/logo-brasil.png",
  "/cnh-doc-official.png",
  "/qr-consulta-cnh.png",
  "/crlv-doc-official.png",
  "/favicon.ico",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navegações: Cache com fallback ou rede
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put("/", copy));
          }
          return response;
        })
        .catch(() => caches.match("/") || new Response("Offline", { status: 503 }))
    );
    return;
  }

  // Demais arquivos: rede primeiro (garante a versão mais nova), cache só como fallback offline
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(() => caches.match(request).then((cached) => cached || Response.error()))
  );
});
