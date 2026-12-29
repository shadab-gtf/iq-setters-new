import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/products/post-sales-lms", { waitUntil: "networkidle" });
  await page.getByRole("tablist", { name: "Post-sales steps" }).scrollIntoViewIfNeeded();
});

test("choosing a tab shows its panel and only its panel", async ({ page }) => {
  const tab = page.getByRole("tab", { name: /Multi-Level Approvals/ });
  await tab.click();
  await expect(tab).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#booking-panel-2")).toBeVisible();
  await expect(page.locator("#booking-panel-2")).toContainText("Approval Request");
  for (const other of [0, 1, 3]) await expect(page.locator(`#booking-panel-${other}`)).toBeHidden();
});

test("arrow keys, Home and End move between tabs", async ({ page }) => {
  const tabs = page.getByRole("tab");
  await tabs.nth(0).click();
  await page.keyboard.press("ArrowRight");
  await expect(tabs.nth(1)).toBeFocused();
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("End");
  await expect(tabs.nth(3)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowRight");
  await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowLeft");
  await expect(tabs.nth(3)).toHaveAttribute("aria-selected", "true");
});

test("on small screens the chosen tab scrolls to the centre", async ({ page, isMobile }) => {
  test.skip(!isMobile, "the tabs only scroll sideways on small screens");
  for (const index of [1, 2]) {
    await page.getByRole("tab").nth(index).click();
    await expect
      .poll(async () =>
        page.getByRole("tab").nth(index).evaluate((tab) => {
          const box = tab.getBoundingClientRect();
          return Math.abs(box.left - (window.innerWidth - box.right));
        }),
      )
      .toBeLessThan(6);
  }
});
