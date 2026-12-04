import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: { port: 4179, host: '127.0.0.1', strictPort: true },
  build: { target: 'es2022', assetsInlineLimit: 0 },
});
