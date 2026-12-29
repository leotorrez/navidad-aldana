// Registro del service worker del PWA.
// En desarrollo no se registra nada (Vite + HMR no se llevan bien con caché);
// en producción se registra `sw.js`, que el plugin de vite.config.js genera
// a partir de src/sw.js con la lista real de archivos del build.
export function registerPwa() {
  if (!('serviceWorker' in navigator)) return
  if (!import.meta.env.PROD) return

  window.addEventListener('load', () => {
    // base: './' → sw.js queda junto a index.html
    const swUrl = new URL('sw.js', window.location.href).href
    navigator.serviceWorker.register(swUrl, { scope: './' }).catch((err) => {
      console.warn('[PWA] No se pudo registrar el service worker:', err)
    })
  })
}
