// Erzeugt die App-Icons aus public/favicon.svg: `npm run icons` (Ergebnis landet in public/).
import { defineConfig, type Preset } from '@vite-pwa/assets-generator/config'
import { APP } from './src/app-info.ts'

const preset: Preset = {
  transparent: { sizes: [64, 192, 512], favicons: [[48, 'favicon.ico']] },
  maskable: { sizes: [512], padding: 0.1, resizeOptions: { background: APP.farben.icon } },
  apple: { sizes: [180], padding: 0.1, resizeOptions: { background: APP.farben.icon } },
}

export default defineConfig({ preset, images: ['public/favicon.svg'] })
