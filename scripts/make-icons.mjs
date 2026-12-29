// Genera los iconos del PWA en public/icons/ renderizando el emoji 🎄 sobre
// el mismo fondo nocturno de la tarjeta.
//
// Uso:  npm run pwa:icons
//
// Necesita Playwright (solo para regenerar iconos, no para correr la app):
//   npm i -D playwright && npx playwright install chromium
// Si preferís no instalar nada, podés reemplazar los PNG de public/icons/
// a mano (192x192, 512x512, 512x512 maskable y 180x180 para iOS).
import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = resolve(root, 'public/icons')

let chromium
try {
  ;({ chromium } = await import('playwright'))
} catch {
  console.error('Falta Playwright. Corré: npm i -D playwright && npx playwright install chromium')
  process.exit(1)
}

const bg = `
  radial-gradient(ellipse 120% 80% at 50% -10%, #2a4b8d 0%, transparent 55%),
  linear-gradient(180deg, #050d1f 0%, #0c2148 45%, #16326b 100%)`

const html = (size, scale) => `<!doctype html><html><head><style>
  html,body{margin:0;width:${size}px;height:${size}px;background:${bg};overflow:hidden}
  .wrap{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
  .glow{position:absolute;width:${size * 0.9}px;height:${size * 0.9}px;border-radius:50%;
    background:radial-gradient(circle, rgba(255,209,102,.35) 0%, rgba(255,209,102,.08) 45%, transparent 70%)}
  .e{position:relative;font-size:${size * scale}px;line-height:1;transform:translateY(2%)}
  .snow{position:absolute;border-radius:50%;background:#fff;box-shadow:0 0 8px rgba(255,255,255,.9)}
</style></head><body><div class="wrap"><div class="glow"></div>
  <span class="snow" style="left:14%;top:18%;width:${size * 0.03}px;height:${size * 0.03}px"></span>
  <span class="snow" style="left:82%;top:24%;width:${size * 0.022}px;height:${size * 0.022}px"></span>
  <span class="snow" style="left:72%;top:78%;width:${size * 0.026}px;height:${size * 0.026}px"></span>
  <span class="snow" style="left:24%;top:74%;width:${size * 0.02}px;height:${size * 0.02}px"></span>
  <div class="e">🎄</div></div></body></html>`

const jobs = [
  { file: 'icon-192.png', size: 192, scale: 0.56 },
  { file: 'icon-512.png', size: 512, scale: 0.56 },
  { file: 'icon-maskable-512.png', size: 512, scale: 0.42 },
  { file: 'apple-touch-icon.png', size: 180, scale: 0.56 },
]

mkdirSync(outDir, { recursive: true })
const browser = await chromium.launch()
for (const job of jobs) {
  const page = await browser.newPage({ viewport: { width: job.size, height: job.size }, deviceScaleFactor: 1 })
  await page.setContent(html(job.size, job.scale))
  await page.waitForTimeout(150)
  await page.screenshot({ path: resolve(outDir, job.file) })
  await page.close()
  console.log('wrote public/icons/' + job.file)
}
await browser.close()
