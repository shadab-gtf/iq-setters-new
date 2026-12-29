import { expect, test } from "@playwright/test";

const pages = [
  "/",
  "/about",
  "/products",
  "/products/post-sales-lms",
  "/work-culture",
  "/work-with-us",
  "/faqs",
  "/blogs",
  "/blogs/why-website-speed-matters",
  "/contact",
  "/privacy-policy",
  "/refund-policy",
  "/terms-of-use",
];

for (const path of pages) {
  test(`${path} renders cleanly`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => message.type() === "error" && errors.push(message.text()));

    const response = await page.goto(path, { waitUntil: "networkidle" });
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("[data-website-header]")).toHaveCount(1);
    await expect(page.locator("[data-website-footer]")).toHaveCount(1);
    await expect(page).toHaveTitle(/IQ ?Setters/i);

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, "page scrolls sideways").toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("an unknown address answers 404 with the full site frame", async ({ page }) => {
  const response = await page.goto("/no-such-page-anywhere");
  expect(response?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("[data-website-header]")).toHaveCount(1);
  await expect(page.locator("[data-website-footer]")).toHaveCount(1);
});

test("an unknown blog post answers 404", async ({ page }) => {
  const response = await page.goto("/blogs/no-such-post");
  expect(response?.status()).toBe(404);
});

for (const path of ["/products/hrms", "/pricing"]) {
  test(`${path} shows a coming-soon page kept out of search`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toContainText(/coming soon/i);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });
}
