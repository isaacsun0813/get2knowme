import { expect, test, type Page } from "@playwright/test";
import { installRenderProbe } from "../../scripts/render-probe.mjs";
import { sceneReady } from "./helpers";

type RenderStats = {
  scene: string;
  width: number;
  height: number;
  draws: number;
  offscreenPasses: number;
  offscreenSize: number;
  maxTextureSize: number;
};

declare global {
  interface Window {
    renderProbe: { reset: () => void; read: () => RenderStats[] };
  }
}

function worldStats(page: Page) {
  return page.evaluate(
    () =>
      window.renderProbe.read().find(({ scene }) => scene === "isaacs-world")!,
  );
}

test("limited hardware uses smaller real render targets while keeping flight and photos", async ({
  page,
}) => {
  await page.addInitScript(installRenderProbe, { weak: true });
  await sceneReady(page);
  const world = page.locator('canvas[data-scene="isaacs-world"]');
  const width = (await world.boundingBox())!.width;
  const stats = await worldStats(page);
  expect(stats.width).toBeLessThanOrEqual(Math.ceil(width));
  expect(stats.offscreenSize).toBe(1024);
  await page.getByRole("button", { name: "Take flight", exact: true }).click();
  await page.keyboard.down("w");
  await expect
    .poll(async () =>
      Number(
        await page.getByTestId("flight-status").getAttribute("data-speed"),
      ),
    )
    .toBeGreaterThan(2);
  await page.keyboard.up("w");
  await page.goto("/#logbook");
  await expect(page.locator(".pile-count")).toHaveText("1 of 17");
  await page.getByRole("button", { name: "Next photo" }).click();
  await expect(page.locator(".pile-count")).toHaveText("2 of 17");
});

test("the overview stops rendering in a hidden tab and resumes when visible", async ({
  page,
}) => {
  await page.addInitScript(installRenderProbe);
  await sceneReady(page);
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", {
      configurable: true,
      get: () => true,
    });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page.waitForTimeout(150);
  await page.evaluate(() => window.renderProbe.reset());
  await page.waitForTimeout(600);
  expect((await worldStats(page)).draws).toBe(0);
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", {
      configurable: true,
      get: () => false,
    });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect
    .poll(async () => (await worldStats(page)).draws)
    .toBeGreaterThan(0);
});

test("the globe stops drawing while a page is open", async ({ page }) => {
  await page.addInitScript(installRenderProbe);
  await sceneReady(page);
  await page.evaluate(() => {
    location.hash = "career";
  });
  await expect(page.locator(".journal-view")).toHaveAttribute(
    "data-motion",
    "open",
  );
  await page.waitForTimeout(150);
  await page.evaluate(() => window.renderProbe.reset());
  await page.waitForTimeout(500);
  expect((await worldStats(page)).draws).toBe(0);
});
