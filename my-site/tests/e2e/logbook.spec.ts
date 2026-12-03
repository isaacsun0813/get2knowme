import { expect, test } from "@playwright/test";

const places = [
  "Zurich",
  "Stoos",
  "Aletsch",
  "Zermatt",
  "Interlaken",
  "Ticino",
  "Milan",
  "Monte Carlo",
  "Munich",
  "Chicago",
  "El Yunque",
];

test("the logbook lists every stop in route order with all 17 photos", async ({
  page,
}, info) => {
  await page.goto("/#logbook");
  await expect(
    page.getByRole("heading", { name: "Logbook", exact: true }),
  ).toBeVisible();
  const stops = page.locator(".logbook-stop");
  await expect(stops).toHaveCount(places.length);
  await expect(stops.locator("h2")).toHaveText(places);
  await expect(
    page.getByText("47.37° N, 8.54° E", { exact: true }),
  ).toBeVisible();
  const photos = page.locator(".logbook-photo");
  await expect(photos).toHaveCount(17);
  for (let i = 0; i < 17; i++) {
    await photos.nth(i).scrollIntoViewIfNeeded();
    await expect(photos.nth(i).locator("img")).toBeVisible();
    if (info.project.name === "desktop" || info.project.name === "webkit")
      expect((await photos.nth(i).boundingBox())!.width).toBeGreaterThanOrEqual(
        300,
      );
  }
});

test("the old adventure link lands on the logbook", async ({ page }) => {
  await page.goto("/#adventure");
  await expect(page).toHaveURL(/#logbook$/);
  await expect(
    page.getByRole("heading", { name: "Logbook", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Back to the world" }).click();
  await expect(
    page.getByRole("button", { name: "Zurich · logbook" }),
  ).toBeVisible();
});

test("photos open the viewer in route order and keyboard focus comes back", async ({
  page,
}) => {
  await page.goto("/#logbook");
  await page
    .getByRole("button", { name: "View Milan photograph", exact: true })
    .click();
  const dialog = page.getByRole("dialog", { name: "Travel photograph" });
  await expect(dialog.getByRole("heading", { name: "Milan" })).toBeVisible();
  await dialog.getByRole("button", { name: "Next photo", exact: true }).click();
  await expect(
    dialog.getByRole("heading", { name: "Monte Carlo" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  const zermatt = page.getByRole("button", {
    name: "View Zermatt photograph",
    exact: true,
  });
  await zermatt.focus();
  await page.keyboard.press("Enter");
  await expect(dialog.getByRole("heading", { name: "Zermatt" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(zermatt).toBeFocused();
});

test("the inked route draws as the page scrolls and the glider follows", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#logbook");
  const route = page.locator(".logbook-route > svg");
  const line = route.locator("> path");
  const glider = page.locator(".logbook-glider");
  await expect
    .poll(async () => Number(await route.getAttribute("data-progress")))
    .toBeLessThan(0.2);
  const dashoffset = () =>
    line.evaluate((element) => Number(element.style.strokeDashoffset));
  expect(await dashoffset()).toBeGreaterThan(0);
  const start = await glider.evaluate((element) => element.style.transform);
  await page.locator(".journal-view").evaluate((element) => {
    element.scrollTo(0, element.scrollHeight);
  });
  await expect
    .poll(async () => Number(await route.getAttribute("data-progress")))
    .toBeGreaterThan(0.95);
  expect(await dashoffset()).toBeLessThan(
    (await line.evaluate((element) =>
      (element as SVGPathElement).getTotalLength(),
    )) * 0.05,
  );
  expect(await glider.evaluate((element) => element.style.transform)).not.toBe(
    start,
  );
});

test("reduced motion shows the whole route and parks the glider", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#logbook");
  const line = page.locator(".logbook-route > svg > path");
  const glider = page.locator(".logbook-glider");
  await expect
    .poll(() =>
      line.evaluate((element) => parseFloat(element.style.strokeDashoffset)),
    )
    .toBe(0);
  const parked = await glider.evaluate((element) => element.style.transform);
  await page.locator(".journal-view").evaluate((element) => {
    element.scrollTo(0, element.scrollHeight);
  });
  await page.waitForTimeout(300);
  expect(await glider.evaluate((element) => element.style.transform)).toBe(
    parked,
  );
});

test("no page holds a canvas, since the sheet is transformed as it opens", async ({
  page,
}) => {
  await page.goto("/#logbook");
  await expect(
    page.locator(".journal-view .logbook-photo").first(),
  ).toBeVisible();
  await expect(page.locator(".journal-view canvas")).toHaveCount(0);
});
