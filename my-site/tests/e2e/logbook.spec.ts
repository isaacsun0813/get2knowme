import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/#logbook");
  await expect(page.locator(".journal-view")).toHaveAttribute(
    "data-motion",
    "open",
    { timeout: 30_000 },
  );
});

test("the old adventure link lands on the logbook", async ({ page }) => {
  await page.goto("/#adventure");
  await expect(page).toHaveURL(/#logbook$/);
  await expect(
    page.getByRole("heading", { name: "I'm an adrenaline junkie" }),
  ).toBeAttached();
});

test("the photo pile steps through every photo and wraps around", async ({
  page,
}) => {
  const count = page.locator(".pile-count");
  const next = page.getByRole("button", { name: "Next photo" });
  const seen = new Set<string>();
  await expect(count).toHaveText("1 of 17");
  for (let index = 0; index < 17; index++) {
    seen.add(
      (await page
        .locator('.pile-print[data-depth="0"] img')
        .getAttribute("src"))!,
    );
    await next.click();
  }
  expect(seen.size).toBe(17);
  await expect(count).toHaveText("1 of 17");
  await page.getByRole("button", { name: "Previous photo" }).click();
  await expect(count).toHaveText("17 of 17");
  // WebKit does not focus a clicked button.
  await next.focus();
  await page.keyboard.press("ArrowRight");
  await expect(count).toHaveText("1 of 17");
  await expect(page.locator(".pile-thrown")).toHaveCount(0);
});

test("the top photo follows a drag, springs back, or gets thrown", async ({
  page,
}) => {
  const top = page.locator('.pile-print[data-depth="0"]');
  const count = page.locator(".pile-count");
  await top.scrollIntoViewIfNeeded();
  const box = (await top.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 40, y, { steps: 4 });
  expect(await top.evaluate((element) => element.style.translate)).toMatch(
    /^40px/,
  );
  await page.waitForTimeout(60);
  await page.mouse.move(x + 41, y);
  await page.mouse.up();
  await expect(count).toHaveText("1 of 17");
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 130, y, { steps: 5 });
  await page.mouse.up();
  await expect(count).toHaveText("2 of 17");
});
