const { test, expect, entrar, ir, observado } = require('./base')

test('CT33 Buscar couve', async ({ page }) => {
  await entrar(page)
  await ir(page, 'Atividades')
  await expect(page.locator('tbody tr')).toHaveCount(4)
  await page.getByPlaceholder('Buscar registros…').fill('couve')

  const linhas = page.locator('tbody tr')
  await expect(linhas).toHaveCount(1)
  await expect(linhas).toContainText('Plantar couve')
  observado('A busca por couve reduziu as quatro atividades a uma linha com Plantar couve.')
})
