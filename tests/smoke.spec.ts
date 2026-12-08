import { expect, test } from '@playwright/test'

test.describe('portfolio smoke test', () => {
  test('page loads without errors', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })

    await page.goto('./')
    await expect(page).toHaveTitle(/Aditya/i)
    await expect(page.locator('h1')).toBeVisible()
    expect(errors).toEqual([])
  })

  test('main sections are present', async ({ page }) => {
    await page.goto('./')
    for (const id of ['home', 'play', 'about', 'skills', 'work', 'contact']) {
      await expect(page.locator(`#${id}`)).toHaveCount(1)
    }
  })

  test('every project card links to a real https URL', async ({ page }) => {
    await page.goto('./')
    const cards = page.locator('#work .project-card')
    await expect(cards).not.toHaveCount(0)

    for (const card of await cards.all()) {
      await expect(card.locator('h3')).not.toBeEmpty()
      const href = await card.getAttribute('href')
      expect(href, 'project link').toMatch(/^https:\/\//)
      await expect(card).toHaveAttribute('target', '_blank')
      await expect(card).toHaveAttribute('rel', /noreferrer/)
    }
  })

  test('profile image loads under the deploy base path', async ({ page }) => {
    await page.goto('./')
    const image = page.locator('.portrait-frame img')
    await image.scrollIntoViewIfNeeded()
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
  })

  test('no horizontal scroll', async ({ page }) => {
    await page.goto('./')
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(1)
  })
})
