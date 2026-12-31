import { test, expect } from '@playwright/test';
test("Iframe Handling", async ({ page }) => {

  await page.goto("https://app.thetestingacademy.com/playwright/frames/");

  const allframes = await page.frames();

  const firstframe = await page.frame("vehicle-form");

  await firstframe.locator("#nameInput").fill("abcd");
  await page.waitForTimeout(2000);
});