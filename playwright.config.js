
import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './src/tests/e2e',
  fullyParallel: true,
  reporter: 'list',

  use: {
    baseURL: 'http://127.0.0.1:5173',
    browserName: 'chromium'
  },

  webServer: {
    command: 'npm run dev -- --host 127.0.0.1',
    url: 'http://127.0.0.1:5173',
    reuseExistingServer: !process.env.CI,
    timeout: 30000
  }
})
