import { installRenderProbe } from "./render-probe.mjs";
import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1280, height: 800 },
  deviceScaleFactor: 2,
});
if (process.env.CPU_RATE) {
  const session = await page.context().newCDPSession(page);
  await session.send("Emulation.setCPUThrottlingRate", {
    rate: Number(process.env.CPU_RATE),
  });
}
await page.addInitScript(installRenderProbe, { weak: !!process.env.LOW_POWER });
const base = process.env.BASE_URL || "http://127.0.0.1:3107";
const report = {
  cpuRate: Number(process.env.CPU_RATE || 1),
  weakHardware: !!process.env.LOW_POWER,
  modes: {},
};
async function sample(name, action) {
  await page.evaluate(() => window.renderProbe.reset());
  const start = Date.now();
  if (action) await action();
  else await page.waitForTimeout(3000);
  report.modes[name] = {
    milliseconds: Date.now() - start,
    rendering: await page.evaluate(() => window.renderProbe.read()),
  };
}
try {
  await page.goto(base);
  await page
    .getByRole("button", { name: "Take flight", exact: true })
    .waitFor();
  await page.waitForFunction(
    () =>
      document.querySelector(".world-entered") &&
      getComputedStyle(document.querySelector(".world-stage")).opacity === "1",
  );
  await sample("overview");
  await page.getByRole("button", { name: "Take flight", exact: true }).click();
  await page.waitForFunction(
    () =>
      document.querySelector('canvas[data-scene="isaacs-world"]').dataset
        .cameraTravel === "idle",
  );
  await page.keyboard.down("w");
  await page.waitForTimeout(1000);
  await sample("flight");
  await page.keyboard.up("w");
  await page.goto(`${base}/#logbook`);
  await page.locator(".journal-view[data-motion='open']").waitFor();
  await page.waitForTimeout(1000);
  await sample("pageOpen");
  const output = process.env.OUTPUT || "artifacts/performance/rendering.json";
  await mkdir("artifacts/performance", { recursive: true });
  await writeFile(output, JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}
