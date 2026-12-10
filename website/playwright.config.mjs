import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './browser-tests',
  use: { baseURL: 'http://127.0.0.1:4321', browserName: 'chromium' },
  webServer: { command: 'npm run preview -- --host 127.0.0.1 --port 4321', url: 'http://127.0.0.1:4321/GitPractice/', reuseExistingServer: false },
  projects: [{name:'chromium',use:{browserName:'chromium'}}, ...(process.env.FULL_UI_AUDIT === '1' ? [{name:'firefox',use:{browserName:'firefox'}},{name:'webkit',use:{browserName:'webkit'}}] : [])],
  reporter: 'list',
});
