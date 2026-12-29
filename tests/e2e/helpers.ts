import type { Page } from "@playwright/test";

/**
 * Waits for the page's entrance animations (header slide-in, reveals) to finish, as a person would before
 * clicking. Looping and scroll-linked animations are left alone, since they never finish.
 */
export async function settle(page: Page) {
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((animation) => animation.timeline === document.timeline && animation.effect?.getTiming().iterations !== Infinity)
        .map((animation) => animation.finished.catch(() => undefined)),
    ),
  );
}
