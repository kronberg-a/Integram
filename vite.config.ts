import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'node:path';

export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? '/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['manifest.webmanifest', 'icons/*.svg'],
      manifest: false,
      workbox: {
        // Cache all JS, CSS, HTML, KaTeX fonts, and SVG assets for 100% offline use
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2,ttf}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const norm = id.replace(/\\/g, '/');
          if (norm.includes('node_modules/react') || norm.includes('node_modules/scheduler')) {
            return 'vendor-react';
          }
          if (norm.includes('node_modules/katex')) {
            return 'vendor-katex';
          }
          if (norm.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          if (norm.includes('/src/components/animations/')) {
            return 'animations-engine';
          }
          if (
            norm.includes('/src/components/lab/') ||
            norm.includes('/src/engine/math/') ||
            norm.includes('/src/pages/IntegralLabPage')
          ) {
            return 'lab-engine';
          }
          if (norm.includes('/src/content/geometry/') || norm.includes('/src/content/linalg/')) {
            return 'content-geo-linalg';
          }
          if (norm.includes('/src/content/techniques/')) {
            return 'content-techniques';
          }
          if (
            norm.includes('/src/content/calc1/') ||
            norm.includes('/src/content/calc2/') ||
            norm.includes('/src/content/calc3/') ||
            norm.includes('/src/content/precalc/') ||
            norm.includes('/src/content/extra/')
          ) {
            return 'content-calculus';
          }
          return undefined;
        },
      },
    },
  },
});
