import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/visual',
  timeout: 60000,
  use: {
    baseURL: 'http://127.0.0.1:4179',
    viewport: { width: 1280, height: 720 },
    launchOptions: { args: ['--enable-unsafe-swiftshader'] },
  },
  webServer: {
    command: 'pnpm dev',
    url: 'http://127.0.0.1:4179',
    reuseExistingServer: true,
    timeout: 60000,
  },
});
