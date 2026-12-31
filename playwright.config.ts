import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4329/ME_Portfolio/';
export default defineConfig({
  testDir: './tests',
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
