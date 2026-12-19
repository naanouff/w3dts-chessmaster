/**
 * @file vite.web.config.ts
 * @project w3dts
 * @description Static Vite build of the renderer for Vercel (no Electron main/preload).
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const version = JSON.parse(readFileSync(resolve('package.json'), 'utf8')).version as string;

export default defineConfig({
  root: resolve('src/renderer'),
  publicDir: resolve('public'),
  plugins: [react()],
  define: {
    'import.meta.env.VITE_APP_VERSION': JSON.stringify(version),
  },
  build: {
    outDir: resolve('out/renderer'),
    emptyOutDir: true,
  },
  server: {
    fs: {
      allow: [resolve('.')],
    },
  },
});
