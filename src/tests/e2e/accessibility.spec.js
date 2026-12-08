
import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe('BookNest Accessibility Audit', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('should load the dashboard', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'Welcome to BookNest' })
    ).toBeVisible()
  })

  test('should have no accessibility violations on dashboard', async ({ page }) => {
    const results = await new AxeBuilder({ page }).analyze()

    expect(results.violations).toEqual([])
  })

  test('should have no accessibility violations on books panel', async ({ page }) => {
    await page.getByRole('tab', { name: 'Books' }).click()

    const results = await new AxeBuilder({ page }).analyze()

    expect(results.violations).toEqual([])
  })

  test('should navigate tabs using arrow keys', async ({ page }) => {
    const dashboardTab = page.getByRole('tab', { name: 'Dashboard' })
    const booksTab = page.getByRole('tab', { name: 'Books' })

    await dashboardTab.focus()
    await page.keyboard.press('ArrowRight')

    await expect(booksTab).toHaveAttribute('aria-selected', 'true')
    await expect(page.locator('#books-panel')).toBeVisible()
  })

  test('should navigate to the last tab using End key', async ({ page }) => {
    const dashboardTab = page.getByRole('tab', { name: 'Dashboard' })
    const membersTab = page.getByRole('tab', { name: 'Members' })

    await dashboardTab.focus()
    await page.keyboard.press('End')

    await expect(membersTab).toHaveAttribute('aria-selected', 'true')
    await expect(page.locator('#members-panel')).toBeVisible()
  })

  test('should provide accessible names for action buttons', async ({ page }) => {
    await page.getByRole('tab', { name: 'Books' }).click()

    const deleteButton = page.getByRole('button', {
      name: 'Delete The Alchemist'
    })

    await expect(deleteButton).toBeVisible()
  })
})
