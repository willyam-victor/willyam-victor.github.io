import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { projetos } from '../../src/dados/projetos'

const paginas = ['/', ...projetos.map((p) => `/projetos/${p.slug}/`)]
for (const caminho of paginas) {
  test(`${caminho} sem erros, acessível e sem deslocamento lateral`, async ({ page }) => {
    const erros: string[] = []
    page.on('pageerror', (e) => erros.push(e.message))
    await page.route('https://tiles.openfreemap.org/**', (r) => r.abort())
    await page.goto(caminho)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    if (caminho !== '/') await expect(page.locator('.caso-demo .app').first()).toBeVisible({ timeout: 20_000 })
    await page.waitForTimeout(2500)
    const { violations } = await new AxeBuilder({ page }).analyze()
    expect(violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target).join(' | ')}`)).toEqual([])
    await page.setViewportSize({ width: 320, height: 640 })
    await page.waitForTimeout(300)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
    expect(erros).toEqual([])
  })
}

test('a página inicial leva aos dez projetos e tem as imagens de todos', async ({ page }) => {
  await page.goto('/')
  for (const p of projetos) await expect(page.locator('#projetos').getByRole('heading', { name: p.nome, exact: true }).getByRole('link')).toHaveAttribute('href', `/projetos/${p.slug}/`)
  const partidas = await page.evaluate(async (urls) => {
    const r = await Promise.all(urls.map(async (u) => ((await fetch(u)).headers.get('content-type')?.startsWith('image/') ? '' : u)))
    return r.filter(Boolean)
  }, projetos.flatMap((p) => [`/capturas/${p.slug}.webp`, `/capturas/${p.slug}-m.webp`]))
  expect(partidas).toEqual([])
})

test('escolher um problema mostra a ferramenta e leva até ela', async ({ page }) => {
  await page.goto('/')
  for (const p of projetos) await expect(page.getByRole('button', { name: p.problema })).toBeVisible()
  const linha = page.getByRole('button', { name: 'O banco não bate certo com as faturas' })
  await linha.scrollIntoViewIfNeeded()
  await linha.click()
  await expect(linha).toHaveAttribute('aria-expanded', 'true')
  await expect(linha).toBeInViewport()
  await expect(page.getByRole('link', { name: /^Abrir a ferramenta/ })).toHaveCount(1)
  await page.getByRole('link', { name: 'Abrir a ferramenta: Conciliação bancária' }).click()
  await expect(page).toHaveURL(/\/projetos\/conciliacao\/$/)
})

test('a conta das vendas reage aos controlos pelo teclado', async ({ page }) => {
  await page.goto('/')
  const desconto = page.getByRole('slider', { name: 'Desconto dado' })
  await expect(page.locator('.in-conclusao')).toContainText('As vendas desceram')
  await desconto.press('Home')
  await expect(desconto).toHaveAttribute('aria-valuetext', '0%')
  await expect(page.locator('.in-conclusao')).toContainText('As vendas subiram')
})

test('vindo de um projeto, a ligação abre a secção certa', async ({ page }) => {
  await page.goto('/#percurso')
  await expect(page.locator('#t-percurso')).toBeInViewport()
})
