import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Hashed file names, so assets can be cached for a year (see public/_headers).
    assetsInlineLimit: 0,
    sourcemap: false,
  },
  server: {
    // The API lives in the Worker; in local dev, run `npx wrangler dev` and Vite proxies to it.
    proxy: { '/api': 'http://127.0.0.1:8787' },
  },
});
