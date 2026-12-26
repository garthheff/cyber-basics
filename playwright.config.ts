import { defineConfig } from '@playwright/test';

// Test the production files under a subdirectory, as on a GitHub project site.
const pages = process.env.PAGES_PREVIEW === '1';
const baseURL = pages ? 'http://127.0.0.1:4173/cyber-basics/' : 'http://127.0.0.1:5173/';

export default defineConfig({
  testDir: 'tests',
  timeout: 30000,
  retries: 0,
  workers: 1,
  use: {
    baseURL,
    launchOptions: { args: ['--mute-audio'] },
    channel: process.env.TEST_CHROME === '1' ? 'chrome' : undefined,
    viewport: { width: 1600, height: 1000 },
    headless: true,
  },
  webServer: {
    command: pages
      ? 'npx vite preview --host 127.0.0.1 --port 4173 --strictPort --base /cyber-basics/'
      : 'npm run dev',
    url: baseURL,
    reuseExistingServer: false,
  },
});
