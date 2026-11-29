import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4175';
const proxy = process.env.PLAYWRIGHT_PROXY;
const proxyCertificate = process.env.PLAYWRIGHT_PROXY_CERTIFICATE;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  workers: 4,
  timeout: 110_000,
  expect: {timeout: 70_000},
  use: {
    browserName: 'chromium',
    baseURL,
    proxy: proxy ? {server: proxy, bypass: '127.0.0.1'} : undefined,
    ignoreHTTPSErrors: Boolean(proxyCertificate),
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
      args: proxyCertificate ? [`--ignore-certificate-errors-spki-list=${proxyCertificate}`] : [],
    },
  },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4175 --strictPort',
    url: baseURL,
  },
});
