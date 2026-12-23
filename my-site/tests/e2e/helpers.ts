import { expect, type Page } from "@playwright/test";

export async function sceneReady(page: Page) {
  await page.goto("/");
  await expect(
    page.getByRole("button", { name: "Take flight", exact: true }),
  ).toBeEnabled({ timeout: 30_000 });
  await expect(page.locator('canvas[data-scene="isaacs-world"]')).toBeVisible();
  await expect(page.locator(".world-stage")).toHaveCSS("opacity", "1");
}
