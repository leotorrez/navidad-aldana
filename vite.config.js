import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * PWA: genera `dist/sw.js` a partir de `src/sw.js`.
 * - Reemplaza `self.__PRECACHE__` por la lista real de archivos del build.
 * - Reemplaza la versión `'dev'` por un hash del contenido, así cada deploy
 *   invalida la caché anterior automáticamente.
 */
function pwaServiceWorker() {
  let outDir = 'dist'
  return {
    name: 'xmas-pwa-service-worker',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    // writeBundle corre cuando los archivos ya están escritos en dist/.
    writeBundle(_options, bundle) {
      // Archivos del bundle + los de public/ que Vite copia a dist/ (iconos,
      // manifest). Los public/ no aparecen en `bundle`, pero ya están en disco.
      const publicFiles = ['manifest.webmanifest']
      for (const name of ['apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png']) {
        publicFiles.push(`icons/${name}`)
      }
      const files = [...Object.keys(bundle), ...publicFiles]
        .map((name) => `./${name.replace(/\\/g, '/')}`)
        .sort()
      const precache = ['./', ...files]
      const source = readFileSync(resolve(__dirname, 'src/sw.js'), 'utf8')
      // El hash incluye la lista de archivos Y el código del SW: si cambia el
      // SW o el bundle, cambia la versión y el navegador re-instala la caché.
      const version = createHash('sha256')
        .update(source + JSON.stringify(precache))
        .digest('hex')
        .slice(0, 10)
      const code = source
        .replace(
          "const VERSION = 'dev' /* PWA_INJECT_VERSION */",
          `const VERSION = '${version}'`,
        )
        .replace(
          "const PRECACHE = ['./'] /* PWA_INJECT_PRECACHE */",
          `const PRECACHE = ${JSON.stringify(precache)}`,
        )
      if (!code.includes(version) || !code.includes('"./index.html"')) {
        throw new Error(
          '[xmas-pwa-service-worker] No se pudo inyectar VERSION/PRECACHE en src/sw.js (¿cambiaste los centinelas?)',
        )
      }
      writeFileSync(resolve(__dirname, outDir, 'sw.js'), code)
      console.log(
        `\n  PWA service worker: dist/sw.js (${precache.length} archivos, v${version})`,
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), pwaServiceWorker()],
  base: './',
  server: {
    host: true, // expone en la red local (0.0.0.0)
    port: 5173,
  },
  preview: {
    host: true,
    port: 4173,
  },
})
