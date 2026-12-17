/// <reference types="vitest/config" />
import { execSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig, type Plugin } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { APP } from './src/app-info.ts'

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as {
  version: string
}

/** Kurzer Commit-Hash für die Versionsanzeige: in GitHub Actions aus GITHUB_SHA, lokal aus git. */
function commitKurz(): string {
  if (process.env.GITHUB_SHA) return process.env.GITHUB_SHA.slice(0, 7)
  try {
    return execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim()
  } catch {
    return 'lokal'
  }
}

// GitHub Pages erlaubt keine eigenen HTTP-Header, daher die CSP als <meta> (nur im Build,
// im Dev-Modus würde sie Vites Hot-Reload blockieren).
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "object-src 'none'",
  "base-uri 'self'",
].join('; ')

/** Setzt Name, Beschreibung und Farbe aus app-info.ts in index.html ein. */
function appHtml(): Plugin {
  return {
    name: 'app-html',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const ersetzt = html
          .replaceAll('__APP_NAME__', APP.name)
          .replaceAll('__APP_KURZNAME__', APP.kurzname)
          .replaceAll('__APP_BESCHREIBUNG__', APP.beschreibung)
          .replaceAll('__APP_THEMA__', APP.farben.thema)
        if (ctx.server) return ersetzt
        return {
          html: ersetzt,
          tags: [
            {
              tag: 'meta',
              attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP },
              injectTo: 'head-prepend',
            },
          ],
        }
      },
    },
  }
}

export default defineConfig({
  // Lokal "/", auf GitHub Pages "/<repo>/" (setzt der Deploy-Workflow, AP2).
  base: process.env.BASE_PATH ?? '/',
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __APP_COMMIT__: JSON.stringify(commitKurz()),
  },
  plugins: [
    svelte(),
    appHtml(),
    VitePWA({
      // Neue Version wird im Hintergrund geladen; die App fragt, bevor sie neu lädt.
      registerType: 'prompt',
      includeAssets: ['favicon.ico', 'favicon.svg', 'apple-touch-icon-180x180.png'],
      manifest: {
        name: APP.name,
        short_name: APP.kurzname,
        description: APP.beschreibung,
        lang: 'de',
        display: 'standalone',
        theme_color: APP.farben.thema,
        background_color: APP.farben.hintergrund,
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
  test: {
    include: ['src/**/*.test.ts'],
  },
})
