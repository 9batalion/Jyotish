import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

const base = process.env.PAGES_BASE || '/jyotish/';
export default defineConfig({
  base,
  plugins: [react(), VitePWA({
    registerType: 'prompt',
    manifest: {
      name: 'Jyotish — Astrologia Wedyjska', short_name: 'Jyotish', lang: 'pl',
      start_url: base, scope: base, id: base, display: 'standalone',
      background_color: '#101322', theme_color: '#101322',
      icons: [{ src: `${base}icon.svg`, sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }]
    },
    workbox: { cleanupOutdatedCaches: true, navigateFallback: `${base}index.html` }
  })],
  test: { environment: 'node', include: ['tests/unit/**/*.test.ts'] }
});
