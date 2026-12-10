import { defineConfig } from '@playwright/test';
// Preview the built artifact rather than the development server to exercise publication behavior.
export default defineConfig({
  testDir: './browser-tests',
  webServer: { command: 'npm run preview -- --host 127.0.0.1 --port 4321', url: 'http://127.0.0.1:4321/GitPractice/', reuseExistingServer: false },
  // Keep routine PR feedback bounded; full audits exercise all three browser engines.
  projects: [{name:'chromium',use:{browserName:'chromium'}}, ...(process.env.FULL_UI_AUDIT === '1' ? [{name:'firefox',use:{browserName:'firefox'}},{name:'webkit',use:{browserName:'webkit'}}] : [])],
  reporter: [['list'], ['html', {open:'never'}]],
  // Limit parallelism for full audits, which generate substantially more evidence.
  workers: process.env.FULL_UI_AUDIT === '1' ? 2 : 3,
  use: { baseURL: 'http://127.0.0.1:4321', trace:'retain-on-failure', screenshot:'only-on-failure' },
});
