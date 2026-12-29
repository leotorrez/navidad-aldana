# Merry Christmas Card 🎄

A small React + CSS animation card to say *thank you for being the best*.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build
```

## Expose to the LAN (open it from your phone)

Vite is already configured with `host: true`, so the dev server is reachable
from other devices on the same Wi-Fi:

```bash
npm run dev
```

Look for the `Network:` line in the terminal, e.g.
`➜  Network: http://192.168.1.50:5173/` and open that URL on your phone.
The PC and the phone must be on the same network, and Windows Firewall
must allow Node.js on private networks (the first time, click **Allow**
on the firewall prompt; you can also run once as admin:
`New-NetFirewallRule -DisplayName "Vite LAN 5173" -Direction Inbound -Protocol TCP -LocalPort 5173 -Action Allow -Profile Private`).

For the production build over the LAN:

```bash
npm run build
npm run preview:lan   # http://<tu-ip>:4173
```

## Make it an iPhone app (PWA — no Mac, no license)

The project is a **PWA**: once hosted over HTTPS, Aldana can install it on her
iPhone straight from Safari and it opens full-screen with its own icon.

1. **Build and host** the `dist/` folder on any free static host:
   Netlify Drop (drag `dist/` onto app.netlify.com/drop), Vercel, Cloudflare
   Pages or GitHub Pages. HTTPS is all that's needed for the service worker.
2. **On her iPhone (Safari)** open the URL → **Share** button → **Add to Home
   Screen** → **Add**. It appears as an app called **Navidad Aldana** with the
   🎄 icon, opens full-screen (no Safari bars) and works offline after the
   first visit (service worker + cached shell, fonts included).
3. **`npm run build`** is enough: the Vite plugin in `vite.config.js` writes
   `dist/sw.js` with the precache list and a content hash, so every deploy
   invalidates the old cache automatically.

> Note: `npm run dev` never registers the service worker (by design);
> to test the PWA locally use `npm run build && npm run preview` on
> `http://localhost:4173`, then DevTools → Application → Service Workers,
> tick **Offline** and reload.

### PWA files

| File | What it does |
|---|---|
| `public/manifest.webmanifest` | App name, icon, `display: standalone` |
| `public/icons/*.png` | 192/512 icons, maskable 512, `apple-touch-icon` 180 |
| `src/sw.js` → `dist/sw.js` | Offline cache (network-first HTML, cache-first assets) |
| `src/pwa.js` | Registers the SW in production only |
| `index.html` | iOS meta tags (`apple-mobile-web-app-*`, `theme-color`) |

Icons can be regenerated with `npm run pwa:icons` (needs
`npm i -D playwright && npx playwright install chromium`) or simply replaced by
PNG files of the same size and names.

## Make it yours

- **Main message** – `src/App.jsx` → the `headline`, `subline`, and `signature` inside `App`.
- **Rotating kind words** – the `KIND_WORDS` array in `src/App.jsx`.
- **Surprise gift messages** – the `SURPRISE_MESSAGES` array in `src/App.jsx`.
- **Colors & animations** – `src/index.css` (variables live at the top with `:root`).
- **App name / icon (PWA)** – `public/manifest.webmanifest`, `index.html` (`apple-mobile-web-app-title`) and `public/icons/`.

## What's animated

- Gentle snowfall with sway and blur
- Twinkling stars and swaying coloured fairy lights
- Drifting aurora light behind a frosted-glass card
- Shimmering gradient headline
- A pure-CSS Christmas tree whose lights blink on after a moment
- Rotating kind words that fade in every few seconds
- A pulsing "Open your surprise" button with floating hearts and a gift dialog
- Subtle pointer-tilt parallax (disabled for `prefers-reduced-motion`)
