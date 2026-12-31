import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
try {
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
  assert.equal(await page.title(), "Covered Call Income Analyzer | Eleanor Ridge");
  assert.equal(await page.locator("#out0").innerText(), "$120.00");
  assert.equal(await page.locator("#out1").innerText(), "$48.00");
  assert.equal(await page.locator("#out2").innerText(), "$620.00");
  assert.equal(await page.locator("#out3").innerText(), "29.20%");
  assert.equal(await page.locator("#out4").innerText(), "$4,880.00");

  await page.locator("#strike").fill("45");
  assert.equal(await page.locator("#out2").innerText(), "-$380.00");

  await page.locator("#shares").fill("150");
  assert.equal(await page.locator("#error").innerText(), "Use positive prices and days, and shares in 100-share contract lots.");

  await page.locator("#reset").click();
  assert.equal(await page.locator("#out2").innerText(), "$620.00");
  await page.setViewportSize({ width: 390, height: 844 });
  assert.ok(await page.locator("#out4").isVisible());
  console.log("Covered Call smoke test passed: baseline payoff, annualized yield, downside scenario, below-spot strike, lot validation, reset, and mobile visibility.");
} finally {
  await browser.close();
}
