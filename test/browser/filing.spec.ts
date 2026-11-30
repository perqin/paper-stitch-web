import { test, expect } from '@playwright/test'

const filing = process.env.ICP_FILING ?? ''
const mpsFiling = process.env.MPS_FILING ?? ''
const mpsUrl = process.env.MPS_FILING_URL ?? ''

for (const width of [1280, 375]) test(`build-time filing footer reserves layout space at ${width}px`, async ({ page }) => {
  await page.setViewportSize({ width, height: 900 })
  await page.goto('/')
  const footer = page.getByRole('contentinfo')
  if (!filing) {
    await expect(footer).toHaveCount(0)
    if (width === 1280) expect((await page.locator('main').boundingBox())!.height).toBe(900)
    return
  }
  const showMps = Boolean(mpsFiling && mpsUrl)
  await expect(footer).toHaveText(`© 2026 Perqin | ${filing}${showMps ? ` | ${mpsFiling}` : ''}`)
  const links = footer.getByRole('link')
  await expect(links).toHaveCount(showMps ? 2 : 1)
  await expect(links.nth(0)).toHaveText(filing)
  await expect(links.nth(0)).toHaveAttribute('href', 'http://beian.miit.gov.cn/')
  if (showMps) {
    await expect(links.nth(1)).toHaveText(mpsFiling)
    await expect(links.nth(1)).toHaveAttribute('href', mpsUrl)
    await expect(links.nth(1)).toHaveAttribute('rel', 'noreferrer')
    await expect(links.nth(1)).toHaveAttribute('target', '_blank')
    const icon = links.nth(1).locator('img')
    await expect(icon).toHaveAttribute('src', /\/mps-icon\.png$/)
    await expect(icon).toHaveAttribute('alt', '')
    await expect.poll(() => icon.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBe(36)
    const size = await icon.evaluate(image => ({
      width: image.getBoundingClientRect().width,
      height: image.getBoundingClientRect().height,
      fontSize: parseFloat(getComputedStyle(image.parentElement!).fontSize),
      first: image.parentElement!.firstElementChild === image,
    }))
    expect(size.first).toBe(true)
    expect(size.width).toBe(size.fontSize)
    expect(size.height).toBe(size.fontSize)
  }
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
