import { expect, test, type Page } from "@playwright/test";
import { settle } from "./helpers";

async function openEnquiry(page: Page, isMobile: boolean) {
  await page.goto("/products", { waitUntil: "networkidle" });
  await settle(page);
  if (isMobile) {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await settle(page);
    await page.locator("#mobile-navigation").getByRole("link", { name: /schedule a demo/i }).click();
  } else {
    await page.locator("[data-header-demo]").click();
  }
  const dialog = page.getByRole("dialog", { name: "See how it fits your team" });
  await expect(dialog).toBeVisible();
  return dialog;
}

test("the demo button opens the enquiry dialog instead of leaving the page", async ({ page, isMobile }) => {
  await openEnquiry(page, isMobile);
  await expect(page).toHaveURL(/\/products$/);
  await expect(page.locator("html")).toHaveAttribute("data-sheet-open", "");
});

test("an empty enquiry shows what is missing and focuses the first field", async ({ page, isMobile }) => {
  const dialog = await openEnquiry(page, isMobile);
  await dialog.getByRole("button", { name: /send enquiry/i }).click();
  await expect(dialog.getByText("Enter your full name.")).toBeVisible();
  await expect(dialog.getByText("Enter your email address.")).toBeVisible();
  await expect(dialog.getByText("Enter your phone number.")).toBeVisible();
  await expect(dialog.getByLabel("Full name")).toBeFocused();
});

test("a complete enquiry is sent and thanked", async ({ page, isMobile }) => {
  const dialog = await openEnquiry(page, isMobile);
  await dialog.getByLabel("Full name").fill("Asha Verma");
  await dialog.getByLabel("Email").fill("asha@example.com");
  await dialog.getByLabel("Phone").fill("+91 98765 43210");
  // A tap lands on the visible pill; its label passes it to the hidden radio.
  await dialog.locator("label", { hasText: "Mobile App" }).click();
  await expect(dialog.getByRole("radio", { name: "Mobile App" })).toBeChecked();
  await dialog.getByRole("button", { name: /send enquiry/i }).click();

  await expect(page.getByRole("heading", { name: "Enquiry sent" })).toBeVisible();
  await page.getByRole("button", { name: /back to the site/i }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("Escape closes the dialog and gives the page back", async ({ page, isMobile }) => {
  await openEnquiry(page, isMobile);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.locator("html")).not.toHaveAttribute("data-sheet-open", /.*/);
});
