import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { sceneReady } from "./helpers";

const notes = [
  ["About me", "Isaac Sun"],
  ["Projects", "Things I've built"],
  ["Career", "timeline"],
  ["Logbook", "I'm an adrenaline junkie"],
  ["Vibes", "i wanted to fly."],
] as const;

async function visit(page: Page, name: string) {
  const toggle = page.locator("[data-map-toggle]");
  await expect(toggle).toBeEnabled({ timeout: 30_000 });
  await toggle.click();
  await page
    .getByRole("navigation", { name: "Map of places" })
    .getByRole("button", { name: new RegExp(`^${name} `, "i") })
    .click();
}

async function closePage(page: Page) {
  await page
    .locator(".journal-view")
    .getByRole("button", { name: "Back to the world", exact: true })
    .click();
  await expect(page.locator(".journal-view")).toHaveCount(0);
}

async function openNote(page: Page, name: string) {
  if (await page.locator(".journal-view").count()) await closePage(page);
  const fallback = page.locator(".fallback-pages");
  if (await fallback.isVisible()) {
    await fallback.getByRole("button", { name, exact: true }).click();
    return;
  }
  await visit(page, name);
  await expect(page.locator(".journal-view")).toHaveAttribute(
    "data-motion",
    "open",
    { timeout: 30_000 },
  );
}

function radius(position: string | null) {
  return Math.hypot(...(position || "").split(",").map(Number));
}

test("Enter opens the nearby page in flight without hijacking focused buttons", async ({
  page,
}) => {
  await sceneReady(page);
  await page.getByRole("button", { name: "Take flight", exact: true }).click();
  const status = page.getByTestId("flight-status");
  await page.keyboard.down("w");
  await expect
    .poll(async () => Number(await status.getAttribute("data-speed")))
    .toBeGreaterThan(1);
  await page.keyboard.up("w");
  const nearest = (await status.textContent())!.split(",")[0];
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new RegExp(`#${nearest}$`));
  const stoppedAtPage = await status.getAttribute("data-position");
  await page.keyboard.press("Escape");
  await expect
    .poll(() => status.getAttribute("data-position"))
    .not.toBe(stoppedAtPage);
  // A header link left focused by a click must not take Enter once flying resumes.
  await page.locator(".sound-toggle").focus();
  await page.keyboard.down("w");
  await expect
    .poll(async () => Number(await status.getAttribute("data-speed")))
    .toBeGreaterThan(1);
  await page.keyboard.up("w");
  const nearestAgain = (await status.textContent())!.split(",")[0];
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new RegExp(`#${nearestAgain}$`));
});

test("the loading atlas gives way to the world and its controls", async ({
  page,
}) => {
  let release: () => void = () => {};
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route("**/models/earth.glb", async (route) => {
    await gate;
    await route.continue();
  });
  await page.goto("/");
  await expect(page.locator(".atlas-opening")).toBeVisible();
  await expect(page.locator(".atlas-opening")).toContainText(
    "a personal atlas,",
  );
  release();
  await expect(
    page.getByRole("button", { name: "Take flight", exact: true }),
  ).toBeEnabled({ timeout: 30_000 });
  await expect(page.locator(".atlas-opening")).toBeHidden();
  await expect(page.locator(".world-stage")).toHaveCSS("opacity", "1");
  await expect(
    page.getByRole("button", { name: "Open the map" }),
  ).toBeVisible();
  await expect(page.locator(".sound-toggle")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Explore", exact: true }),
  ).toHaveCount(0);
});

test("daylight changes with UTC and night lights appear on the dark land", async ({
  page,
}, info) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.setFixedTime(new Date("2026-03-20T20:00:00Z"));
  await sceneReady(page);
  const canvas = page.locator("canvas[data-scene]");
  const renderedColors = async () => {
    const screenshot = await canvas.screenshot();
    return page.evaluate(async (encoded) => {
      const image = new Image();
      image.src = `data:image/png;base64,${encoded}`;
      await image.decode();
      const sample = document.createElement("canvas");
      sample.width = image.width;
      sample.height = image.height;
      const context = sample.getContext("2d")!;
      context.drawImage(image, 0, 0);
      const { data } = context.getImageData(0, 0, sample.width, sample.height);
      let count = 0;
      let dark = 0;
      let sampled = 0;
      const radius = Math.min(sample.width, sample.height) * 0.3;
      for (let y = 0; y < sample.height; y++) {
        for (let x = Math.floor(sample.width / 2); x < sample.width; x++) {
          if (Math.hypot(x - sample.width / 2, y - sample.height / 2) > radius)
            continue;
          sampled++;
          const i = (y * sample.width + x) * 4;
          const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
          if (r > 180 && g > 130 && r > g * 1.03 && g > b * 1.5) count++;
          if (r < 30 && g < 30 && b < 40) dark++;
        }
      }
      return {
        lights: count,
        darkFraction: dark / sampled,
      };
    }, screenshot.toString("base64"));
  };
  const day = (await canvas.getAttribute("data-sun-direction"))!
    .split(",")
    .map(Number);
  expect(day[2]).toBeGreaterThan(0.8);
  const dayLights = (await renderedColors()).lights;
  await page.screenshot({ path: info.outputPath("daylight-noon.png") });
  await page.clock.setFixedTime(new Date("2026-03-21T08:00:00Z"));
  await page.evaluate(() =>
    document.dispatchEvent(new Event("visibilitychange")),
  );
  await expect
    .poll(async () =>
      Number((await canvas.getAttribute("data-sun-direction"))!.split(",")[2]),
    )
    .toBeLessThan(-0.8);
  await expect
    .poll(async () => (await renderedColors()).lights)
    .toBeGreaterThan(dayLights);
  expect((await renderedColors()).darkFraction).toBeLessThan(0.03);
  await page.screenshot({ path: info.outputPath("daylight-midnight.png") });
});

test("all field notes navigate, reflow, and return to the world", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  for (const [name, heading] of notes) {
    await openNote(page, name);
    await expect(
      page.getByRole("heading", { name: heading, exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await expect(page.locator(".journal-view")).toHaveCSS("opacity", "1");
    await page.screenshot({
      path: info.outputPath(`${name.replaceAll(" ", "-")}.png`),
    });
    await closePage(page);
  }
  expect(errors).toEqual([]);
});

test("free flight moves on the sphere and the globe can be turned", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await sceneReady(page);
  await page.getByRole("button", { name: "Take flight", exact: true }).click();
  const status = page.getByTestId("flight-status");
  const start = await status.getAttribute("data-position");
  await page.keyboard.down("w");
  await expect
    .poll(async () => Number(await status.getAttribute("data-speed")))
    .toBeGreaterThan(1);
  await expect.poll(() => status.getAttribute("data-position")).not.toBe(start);
  await page.keyboard.down("d");
  await page.waitForTimeout(400);
  await expect
    .poll(async () =>
      Number(
        await page
          .locator("canvas[data-scene]")
          .getAttribute("data-flight-bank"),
      ),
    )
    .toBeGreaterThan(0.1);
  await page.keyboard.up("d");
  await page.keyboard.up("w");
  expect(radius(await status.getAttribute("data-position"))).toBeCloseTo(31, 2);
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Take flight", exact: true }),
  ).toBeEnabled();
  const canvas = page.locator("canvas[data-scene]");
  await page.waitForTimeout(150);
  const beforeOrbit = await canvas.screenshot();
  const bounds = (await canvas.boundingBox())!;
  await page.mouse.move(
    bounds.x + bounds.width / 2,
    bounds.y + bounds.height / 2,
  );
  await page.mouse.down();
  await page.mouse.move(
    bounds.x + bounds.width / 2 + 90,
    bounds.y + bounds.height / 2,
    { steps: 10 },
  );
  await page.mouse.up();
  await expect
    .poll(async () => beforeOrbit.equals(await canvas.screenshot()))
    .toBe(false);
  expect(errors).toEqual([]);
});

test("gliding to Zurich blows snow off the summit, then braking lands in the meadow", async ({
  page,
}) => {
  test.slow();
  await sceneReady(page);
  await page.getByRole("button", { name: "Take flight", exact: true }).click();
  await visit(page, "Logbook");
  await expect(
    page.getByRole("heading", { name: "Gliding to Zurich" }),
  ).toBeVisible();
  await expect(page).toHaveURL(/#logbook$/, { timeout: 40_000 });
  expect(
    Number(
      await page.locator("canvas[data-scene]").getAttribute("data-snow-bursts"),
    ),
  ).toBeGreaterThan(0);
  await closePage(page);
  const status = page.getByTestId("flight-status");
  await expect(status).toHaveText("logbook, flying");
  await expect(page.getByText("slow down to land here")).toBeVisible();
  await page.keyboard.down("s");
  await expect(status).toHaveAttribute("data-landed", "true", {
    timeout: 40_000,
  });
  await page.keyboard.up("s");
  expect(radius(await status.getAttribute("data-position"))).toBeLessThan(28);
  await page.getByRole("button", { name: "Take off again" }).click();
  await expect(status).toHaveAttribute("data-landed", "false");
});

test("the map can be cancelled, and a glide can be skipped or stopped", async ({
  page,
}) => {
  await sceneReady(page);
  await page.keyboard.press("m");
  const map = page.getByRole("navigation", { name: "Map of places" });
  await expect(map.getByRole("button")).toHaveCount(5);
  await expect(map).not.toContainText("penguins");
  await page.keyboard.press("Escape");
  await expect(map).toHaveCount(0);
  await expect(page.locator("[data-map-toggle]")).toBeFocused();
  await visit(page, "Vibes");
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Take flight", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".journal-view")).toHaveCount(0);
  await visit(page, "Vibes");
  await page.getByRole("button", { name: "Open now" }).click();
  await expect(page).toHaveURL(/#vibes$/);
});

test("the projects page moves the GPU to clean power and links out", async ({
  page,
}) => {
  await page.goto("/#projects");
  const projects = page.locator(".journal-view");
  for (const name of ["CarbonSight", "Grey Market", "PrizeSole", "Verdra"])
    await expect(
      projects.getByRole("heading", { name, exact: true }),
    ).toBeVisible();
  await projects
    .getByRole("button", { name: "Move the GPU to cleaner power" })
    .click();
  await projects
    .getByRole("button", { name: "Send it back to the coal" })
    .click();
  await expect(
    projects.getByRole("button", { name: "Move the GPU to cleaner power" }),
  ).toBeVisible();
  await expect(
    projects.getByRole("link", { name: "See the code" }),
  ).toHaveAttribute("href", "https://github.com/isaacsun0813/CarbonSight");
  await expect(
    projects.getByRole("link", { name: "Visit Verdra" }),
  ).toHaveAttribute("href", "https://verdratech.github.io/Verdra-Site/");
});

test("the world offers the simple version, which holds every page", async ({
  page,
}) => {
  await sceneReady(page);
  await page.getByRole("link", { name: "See the simple version" }).click();
  await expect(page).toHaveURL(/\/simple$/);
  for (const text of ["Foxglove", "CarbonSight", "Northwestern"])
    await expect(page.getByText(text).first()).toBeVisible();
  // The title arrives just after the page during client-side navigation.
  await expect(page).toHaveTitle(/^Isaac Sun: career/);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.map(({ id }) => id)).toEqual([]);
});

test("search engines may index the site and can find both pages", async ({
  request,
}) => {
  for (const path of ["/", "/simple"]) {
    const response = await request.get(path);
    expect(response.headers()["x-robots-tag"]).toBeUndefined();
    const html = await response.text();
    expect(html).not.toContain("noindex");
    expect(html).toContain('rel="canonical"');
  }
  expect(await (await request.get("/simple")).text()).toContain("CarbonSight");
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).not.toMatch(/^Disallow: \/\s*$/m);
  expect(robots).toContain("https://www.isaacsun.net/sitemap.xml");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("https://www.isaacsun.net/simple");
});

test("direct links, back navigation, keyboard close, and the career goal work", async ({
  page,
}) => {
  await page.goto("/#career");
  await expect(page.getByRole("heading", { name: "timeline" })).toBeVisible();
  await page.getByRole("button", { name: "What's next" }).click();
  await expect(
    page.getByText(/sustainability and social good are the core/),
  ).toBeVisible();
  await openNote(page, "Vibes");
  await expect(page).toHaveURL(/#vibes$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await page.goBack();
  await expect(page).toHaveURL(/#career$/);
  await expect(page.getByRole("heading", { name: "timeline" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(".journal-view")).toHaveCount(0);
});

test("no WebGL and failed model loads leave the notes accessible", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      ...args: Parameters<typeof original>
    ) {
      if (String(args[0]).includes("webgl")) return null;
      return original.apply(this, args);
    } as typeof original;
  });
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "A little less 3D. The same little world.",
    }),
  ).toBeVisible();
  await openNote(page, "About me");
  await expect(
    page.getByRole("heading", { name: "Isaac Sun", exact: true }),
  ).toBeVisible();
  await openNote(page, "Logbook");
  await expect(page.locator(".pile-count")).toHaveText("1 of 17");
});

test("model failure can recover and GPU context loss displays the fallback", async ({
  page,
}) => {
  await page.route("**/models/earth.glb", (route) => route.abort());
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "A little less 3D. The same little world.",
    }),
  ).toBeVisible();
  await page.unroute("**/models/earth.glb");
  await page
    .getByRole("button", { name: "Try the globe again", exact: true })
    .click();
  await expect(page.locator("canvas[data-scene]")).toBeVisible();
  await page.locator("canvas[data-scene]").evaluate((element) => {
    if (!(element instanceof HTMLCanvasElement))
      throw new Error("Canvas missing");
    const gl = element.getContext("webgl2");
    const extension = gl?.getExtension("WEBGL_lose_context");
    if (!extension) throw new Error("Context loss extension unavailable");
    extension.loseContext();
  });
  await expect(
    page.getByRole("heading", {
      name: "A little less 3D. The same little world.",
    }),
  ).toBeVisible();
});

test("night-light asset failure can recover to a usable globe", async ({
  page,
}) => {
  await page.route("**/models/night-lights.bin", (route) => route.abort());
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "A little less 3D. The same little world.",
    }),
  ).toBeVisible();
  await page.unroute("**/models/night-lights.bin");
  await page
    .getByRole("button", { name: "Try the globe again", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Take flight", exact: true }),
  ).toBeEnabled({ timeout: 30_000 });
  await visit(page, "Logbook");
  await expect(page).toHaveURL(/#logbook$/, { timeout: 30_000 });
});

test("world and each note pass automated accessibility checks", async ({
  page,
}) => {
  await sceneReady(page);
  for (const note of [null, ...notes.map(([name]) => name)]) {
    if (note) await openNote(page, note);
    if (note)
      await expect(
        page.getByRole("heading", {
          name: notes.find(([name]) => name === note)![1],
          exact: true,
        }),
      ).toBeVisible();
    if (note)
      await expect(page.locator(".journal-view")).toHaveCSS("opacity", "1");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      results.violations.map((v) => ({
        id: v.id,
        targets: v.nodes.map((n) => n.target),
      })),
      note || "world",
    ).toEqual([]);
  }
});

test("reduced motion opens a place from the map without a glide", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await sceneReady(page);
  await visit(page, "Logbook");
  await expect(page).toHaveURL(/#logbook$/);
  await closePage(page);
  await expect(
    page.getByRole("button", { name: "Take flight", exact: true }),
  ).toBeVisible();
});

test("Chicago landmark asset can retry and Career still opens", async ({
  page,
}) => {
  await page.route("**/models/chicago-landmark.glb", (route) => route.abort());
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "A little less 3D. The same little world.",
    }),
  ).toBeVisible();
  await page.unroute("**/models/chicago-landmark.glb");
  await page
    .getByRole("button", { name: "Try the globe again", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Take flight", exact: true }),
  ).toBeEnabled({ timeout: 30_000 });
  await expect(page.locator(".atlas-opening")).toBeHidden();
  await visit(page, "Career");
  await expect(
    page.getByRole("heading", { name: "timeline", exact: true }),
  ).toBeVisible();
});

test("the career map opens one stop at a time by pointer and keyboard", async ({
  page,
}) => {
  await page.goto("/#career");
  const stops = page.locator(".career-stop button");
  await expect(stops).toHaveCount(6);
  const note = page.locator(".career-note h2");
  await expect(note).toHaveText("Foxglove");
  await stops.first().click();
  await expect(note).toHaveText("Northwestern");
  await expect(page.locator('.career-stop [aria-expanded="true"]')).toHaveCount(
    1,
  );
  await expect(page.locator(".career-glider")).toHaveAttribute(
    "data-stop",
    "northwestern",
  );
  await stops.first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(note).toHaveText("Meta");
  await expect(stops.nth(1)).toBeFocused();
});

test("the penguins page draws a wave and passes accessibility checks", async ({
  page,
}) => {
  await page.goto("/#penguins");
  await expect(
    page.getByRole("heading", { name: /I like penguins/ }),
  ).toBeVisible();
  const stage = page.locator(".penguins-page canvas");
  const picture = () =>
    stage.evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL());
  await page.waitForTimeout(4600);
  const resting = await picture();
  await page.getByRole("button", { name: "make a wave" }).click();
  await expect.poll(picture).not.toBe(resting);
  await expect(page).toHaveTitle(/Isaac Sun/);
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(violations).toEqual([]);
});
