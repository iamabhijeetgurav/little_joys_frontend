import { loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vitest/config';

const publicEnvironmentVariables = [
  'REACT_APP_BASE_API_URL_ADDON',
  'REACT_APP_BASE_API_URL_CAKE',
  'REACT_APP_BASE_API_URL_ORDER',
  'REACT_APP_BASE_API_URL_USER',
  'REACT_APP_USER_OTP_SEND_URL',
  'REACT_APP_USER_OTP_VERIFY_URL',
];

const publicDirectory = path.resolve(process.cwd(), 'public');

const publicAssets = {
  name: 'storefront-public-assets',
  apply: 'build',
  generateBundle() {
    for (const entry of readdirSync(publicDirectory, { withFileTypes: true })) {
      if (entry.isFile() && entry.name !== 'index.html') {
        this.emitFile({
          type: 'asset',
          fileName: entry.name,
          source: readFileSync(path.join(publicDirectory, entry.name)),
        });
      }
    }
  },
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'REACT_APP_');
  const define = Object.fromEntries(
    publicEnvironmentVariables.map((name) => [
      `process.env.${name}`,
      env[name] === undefined ? 'undefined' : JSON.stringify(env[name]),
    ]),
  );

  return {
    plugins: [react(), publicAssets],
    define,
    optimizeDeps: {
      entries: ['index.html'],
      esbuildOptions: {
        loader: { '.js': 'jsx' },
      },
    },
    esbuild: {
      loader: 'jsx',
      include: /src\/.*\.jsx?$/,
      exclude: [],
    },
    server: {
      port: 3000,
    },
    build: {
      outDir: 'build',
      copyPublicDir: false,
    },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: './src/setupTests.js',
    },
  };
});
