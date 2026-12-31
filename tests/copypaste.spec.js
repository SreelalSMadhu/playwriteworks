import test, { expect } from "@playwright/test";

test.beforeEach(async({page})=>{
    await page.goto("https://register.rediff.com/register/register.php?FormName=user_details")
})
test("Copypaste",async({page})=>{
    const fullname= await page.getByPlaceholder("Enter your full name")
    await fullname.fill("abc")
    await fullname.click()
    await page.keyboard.press("Control+A")
    await page.keyboard.press("Control+C")

    await page.getByPlaceholder("Enter Rediffmail ID").click()

    await page.keyboard.press("Control+v")

    await page.waitForTimeout(2000)
})
test("Selectfirstword", async ({ page }) => {

  
  const fullname = await page.getByPlaceholder("Enter your full name");

  await fullname.fill("Suresh Krishna");

  await fullname.click();

  await page.keyboard.down('Home'); 
  await page.keyboard.up('Home');

  for (let i = 1; i <= 6; i++) {
    await page.keyboard.press('Shift+ArrowRight'); 
  }

await page.keyboard.press('Control+C');
await page.keyboard.press('Tab');
await page.keyboard.press('Control+V');
await page.waitForTimeout(2000);
});
test.only("Selectlastword", async ({ page }) => {

  const fullname = await page.getByPlaceholder("Enter your full name");
  await fullname.fill("Suresh Krishna");
  await fullname.click();

  for (let i = 1; i <= 7; i++) {
    await page.keyboard.press('Shift+ArrowLeft');
}

await page.keyboard.press('Control+C');
await page.keyboard.press('Backspace');
await page.keyboard.press('Tab');
await page.keyboard.press('Control+V');
await page.waitForTimeout(2000);
});





















