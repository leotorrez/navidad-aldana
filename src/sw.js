// Service worker mínimo: cachea el shell para que la tarjeta funcione sin
// conexión una vez visitada. Es una tarjeta, no necesita estrategias finas.
//
// La versión y la lista PRECACHE se reemplazan en build (vite.config.js) por
// los archivos reales de dist/ y un hash del contenido, así cada deploy
// invalida la caché vieja automáticamente.
const VERSION = 'dev' /* PWA_INJECT_VERSION */
const CACHE = `xmas-card-${VERSION}`
const PRECACHE = ['./'] /* PWA_INJECT_PRECACHE */

const isHtmlRequest = (request, url) =>
  request.mode === 'navigate' ||
  url.pathname.endsWith('/') ||
  url.pathname.endsWith('/index.html')

async function fromCacheOrNetwork(cache, request) {
  // PRIMERO la red (sin caché HTTP), así el HTML siempre es el último deploy.
  try {
    const response = await fetch(request, { cache: 'no-store' })
    if (response && response.ok) {
      const copy = response.clone()
      await cache.put('./', copy)
    }
    return response
  } catch {
    // Sin conexión: lo que quedó guardado en install/uso previo.
    return (await cache.match('./')) || (await cache.match('./index.html')) || Response.error()
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('xmas-card-') && key !== CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  const sameOrigin = url.origin === self.location.origin

  // Navegación y HTML: red primero, caché como respaldo offline.
  if (isHtmlRequest(request, url)) {
    event.respondWith(caches.open(CACHE).then((cache) => fromCacheOrNetwork(cache, request)))
    return
  }

  // Fuentes de Google: stale-while-revalidate (tipografía disponible offline
  // si ya se visitó antes).
  if (!sameOrigin && /fonts\.(googleapis|gstatic)\.com/.test(url.hostname)) {
    event.respondWith(
      caches.open(CACHE).then(async (cache) => {
        const cached = await cache.match(request)
        const fetching = fetch(request)
          .then((response) => {
            if (response && response.ok) cache.put(request, response.clone())
            return response
          })
          .catch(() => null)
        return cached || (await fetching) || Response.error()
      }),
    )
    return
  }

  if (!sameOrigin) return

  // Mismo origen: cache-first (los assets tienen hash) y relleno la caché.
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(request)
      if (cached) return cached
      try {
        const response = await fetch(request)
        if (response && response.ok) cache.put(request, response.clone())
        return response
      } catch {
        return Response.error()
      }
    }),
  )
})
