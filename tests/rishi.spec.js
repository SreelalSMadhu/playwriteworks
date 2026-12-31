const { test, expect } = require('@playwright/test');

test("Rishiherbs", async ({ page }) => {
  await page.goto("https://rishiherbalindia.linker.store/");
  const actualtitle = await page.title();
  console.log("page title is:" + actualtitle);

  await expect(page).toHaveTitle("Rishi Herbal India");

  await expect(page.locator('xpath=//*[@id="logo"]/a/img')).toBeVisible();

  await page.locator('xpath=//*[@id="search"]/input').fill("shampoo");

  await page.locator('xpath=//*[@id="search"]/span/button/i').click();

  const text = await page.locator('xpath=//*[@id="input-search"]').textContent();

  let sortdropdown = page.locator('xpath=//*[@id="input-sort"]');
  await sortdropdown.selectOption({ index: 2 });
  await page.waitForTimeout(2008);

  await page.locator('xpath=//*[@id="content"]/div[3]/div[1]/div/div/div[2]/div/button/span').click();
});