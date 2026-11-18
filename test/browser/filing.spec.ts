import { test, expect } from '@playwright/test'

const filing = process.env.ICP_FILING ?? ''

for (const width of [1280, 375]) test(`build-time filing footer reserves layout space at ${width}px`, async ({ page }) => {
  await page.setViewportSize({ width, height: 900 })
  await page.goto('/')
  const footer = page.getByRole('contentinfo')
  if (!filing) {
    await expect(footer).toHaveCount(0)
    if (width === 1280) expect((await page.locator('main').boundingBox())!.height).toBe(900)
    return
  }
  await expect(footer).toHaveText(`© 2026 Perqin | ${filing}`)
  await expect(footer.getByRole('link')).toHaveText(filing)
  await expect(footer.getByRole('link')).toHaveAttribute('href', 'http://beian.miit.gov.cn/')
  await footer.scrollIntoViewIfNeeded()
  const bounds = (await footer.boundingBox())!
  const main = (await page.locator('main').boundingBox())!
  expect(main.y + main.height).toBeLessThanOrEqual(bounds.y)
  expect(bounds.x + bounds.width / 2).toBeCloseTo(width / 2, 3)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  if (width === 1280) {
    expect(bounds.y + bounds.height).toBeCloseTo(900, 3)
    expect(main.height).toBeLessThan(900)
    expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(900)
  }
})
