const { defineConfig } = require('@playwright/test')
const real = process.env.SMARTPLANT_REAL === '1'
module.exports = defineConfig({
  testDir: './tests',
  testMatch: real ? '**/*.real.js' : '**/*.spec.js',
  workers: 1, retries: 0, forbidOnly: true,
  timeout: real ? 210000 : 60000,
  expect: { timeout: real ? 100000 : 8000 },
  outputDir: real ? 'resultados/temporarios-real' : 'resultados/temporarios',
  reporter: real ? [['./tests/resumo.js', { real }]] : [
    ['list'], ['html', { open: 'never', outputFolder: 'resultados/playwright' }],
    ['./tests/resumo.js', { real }]
  ],
  use: {
    baseURL: 'http://127.0.0.1:4185', locale: 'pt-BR', timezoneId: 'America/Sao_Paulo',
    browserName: 'chromium', viewport: { width: 1360, height: 900 },
    launchOptions: process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM, args: ['--disable-gpu'] } : {},
    serviceWorkers: 'block', trace: real ? 'off' : 'retain-on-failure',
    screenshot: 'off', video: 'off'
  },
  webServer: {
    command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 4185 --strictPort',
    url: 'http://127.0.0.1:4185', reuseExistingServer: false, timeout: 90000
  }
})
