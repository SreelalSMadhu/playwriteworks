import test, { expect } from "@playwright/test";

test.beforeEach("Right And Double Click", async ({ page }) => {

  await page.goto("https://demo.guru99.com/test/simple_context_menu.html");
  await page.waitForLoadState();
});

//RightClick
test("Right Click", async ({ page }) => {

  await page.locator('xpath=//*[@id="authentication"]/span').click({ button: 'right' });
  page.on('dialog', async dlg => {
    console.log(dlg.message());
    await page.waitForTimeout(2500);
    await dlg.accept();
  });

  await page.locator('xpath=//*[@id="authentication"]/ul/li[3]/span').click();
});

//Double Click
test("Double Click", async ({ page }) => {

  page.on('dialog', async dlg => {
    console.log(dlg.message());
    await page.waitForTimeout(2000);
    await dlg.accept();
  });

  await page.locator('xpath=//*[@id="authentication"]/button').dblclick();
});