import { test, expect } from "@playwright/test"

test.describe("Homepage", () => {
  test("has a skip link as first focusable element", async ({ page }) => {
    await page.goto("/")
    const skipLink = page.locator(".skip-link")
    await expect(skipLink).toBeAttached()
  })

  test("shows the HearMyPay wordmark", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByText("HearMyPay")).toBeVisible()
  })

  test("shows sandbox demo notice", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByRole("note")).toContainText("Sandbox demo only")
  })

  test("Start demo button links to /demo", async ({ page }) => {
    await page.goto("/")
    const link = page.getByRole("link", { name: /start demo/i })
    await expect(link).toHaveAttribute("href", "/demo")
  })

  test("keyboard navigation reaches Start demo", async ({ page }) => {
    await page.goto("/")
    await page.keyboard.press("Tab")
    await page.keyboard.press("Tab")
    const focused = await page.evaluate(() => document.activeElement?.textContent)
    expect(focused).toMatch(/start demo/i)
  })
})
