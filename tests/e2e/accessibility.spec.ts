import { test, expect } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"

const ROUTES = ["/", "/demo", "/customer", "/agent", "/voice", "/evidence"]

for (const route of ROUTES) {
  test(`${route} has no critical axe violations`, async ({ page }) => {
    await page.goto(route)

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze()

    // Report violations as a readable failure message
    const critical = results.violations.filter((v) => v.impact === "critical" || v.impact === "serious")

    if (critical.length > 0) {
      const summary = critical
        .map((v) => `[${v.impact}] ${v.id}: ${v.description} (${v.nodes.length} node(s))`)
        .join("\n")
      expect.soft(critical.length, `axe violations on ${route}:\n${summary}`).toBe(0)
    }
  })
}
