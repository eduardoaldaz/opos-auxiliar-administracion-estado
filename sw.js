// Funciona sin conexión: guarda la app en caché y la actualiza en segundo plano.
// Al publicar cambios, sube VERSION para que los móviles descarguen la versión nueva.
const VERSION = 'opos-mercy-v17';

self.addEventListener('install', (e) => self.skipWaiting());

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Primero la red (para tener siempre lo último); si no hay conexión, lo guardado.
self.addEventListener('fetch', (e) => {
  // Solo los archivos de la propia app: lo que va a Supabase (progreso, acceso) nunca se guarda en caché.
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    // cache: 'no-cache' → siempre pregunta al servidor si hay versión nueva (no usa la caché de 10 min del navegador).
    fetch(e.request, { cache: 'no-cache' })
      .then((res) => {
        if (res.ok || res.type === 'opaque') {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
