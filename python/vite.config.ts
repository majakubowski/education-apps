import { createRequire } from 'node:module';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

const require = createRequire(import.meta.url);
const reactVersion = require('react/package.json').version;
const reactDomVersion = require('react-dom/package.json').version;
const cdn = 'https://cdn.jsdelivr.net/npm';
const reactModules = new Map([
  ['react', `${cdn}/react@${reactVersion}/+esm`],
  ['react/jsx-runtime', `${cdn}/react@${reactVersion}/jsx-runtime/+esm`],
  ['react-dom/client', `${cdn}/react-dom@${reactDomVersion}/client/+esm`],
]);

export default defineConfig({
  plugins: [react(), viteSingleFile()],
  publicDir: false,
  build: {
    rollupOptions: {
      external: id => reactModules.has(id) || id.startsWith('https://'),
      output: {
        inlineDynamicImports: true,
        paths: id => reactModules.get(id) ?? id,
      },
    },
  },
});
