import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const remoteMetadata = JSON.parse(
  fs.readFileSync(
    fileURLToPath(new URL('./mfe.remote.json', import.meta.url)),
    'utf8',
  ),
);

export default defineConfig({
  base: process.env.VITE_REMOTE_ASSET_BASE_URL ?? './',
  plugins: [
    react(),
    federation({
      name: remoteMetadata.federationName,
      filename: remoteMetadata.entryFilename,
      exposes: Object.fromEntries(
        Object.entries(remoteMetadata.exposes).map(([key, expose]) => [
          key,
          expose.source,
        ]),
      ),
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
      },
      dts: false,
    }),
  ],
  build: {
    target: 'esnext',
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: '',
    rollupOptions: {
      output: {
        chunkFileNames: '[name]-[hash].js',
        assetFileNames: '[name]-[hash][extname]',
      },
    },
  },
  server: { port: 5001, strictPort: true },
  preview: { port: 5001, strictPort: true },
});
