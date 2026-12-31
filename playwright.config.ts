import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4329/ME_Portfolio/';
export default defineConfig({
  testDir: './tests',
  // Hosted Chromium uses software rendering. Avoid competing WebGL contexts on the runner.
  workers: process.env.CI ? 1 : undefined,
  timeout: process.env.CI ? 90_000 : 45_000,
  expect: { timeout: process.env.CI ? 20_000 : 10_000 },
  outputDir: './tmp/test-results',
  use: {
    baseURL,
    launchOptions: { args: ['--enable-unsafe-swiftshader'] },
  },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4329',
    url: baseURL,
  },
});
