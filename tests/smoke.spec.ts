import { expect, test } from '@playwright/test'

test('home page renders every section without errors', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })

  await page.goto('/')
  await expect(page.locator('h1')).toBeVisible()
  for (const id of ['home', 'play', 'about', 'experience', 'skills', 'work', 'contact']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1)
  }
  expect(errors).toEqual([])
})

test('projects section lists the real projects with code links', async ({ page }) => {
  await page.goto('/')
  const cards = page.locator('.project-card')
  await expect(cards).toHaveCount(6)
  for (const name of ['CivicPulse', 'NoteMind', 'ITMS Gopalganj', 'Bharat Open World', 'CropCare', 'FamilyLive Connect']) {
    await expect(page.locator('.project-card h3', { hasText: name })).toBeVisible()
  }
  const codeLinks = page.locator('.project-links a', { hasText: 'Code' })
  await expect(codeLinks).toHaveCount(6)
  for (const href of await codeLinks.evaluateAll((links) => links.map((link) => link.getAttribute('href')))) {
    expect(href).toMatch(/^https:\/\/github\.com\/Adityaxsahni\//)
  }
})

test('profile image and contact links are present', async ({ page }) => {
  await page.goto('/')
  const portrait = page.locator('.portrait-frame img')
  await expect(portrait).toBeVisible()
  expect(await portrait.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
  await expect(page.locator('a[href="https://github.com/Adityaxsahni"]')).toHaveCount(1)
  await expect(page.locator('a[href^="mailto:"]').first()).toHaveAttribute('href', /@/)
})
