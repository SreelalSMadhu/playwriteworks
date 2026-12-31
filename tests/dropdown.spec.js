import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => { // test.beforeEach is used to run this block of code befor...
await page.goto("https://register.rediff.com/register/register.php?FormName=");
})

test("dropdown", async ({ page }) => {

    await page.waitForTimeout(2000);

    // Select Month
    let monthdropdown = page.locator('select[class="middle month"]');
    await monthdropdown.selectOption({ label: "JUN" });

    // Select Year
    let yeardropdown = page.locator('xpath=/html/body/div[2]/div[2]/form/div/div[8]/select[3]');
    await yeardropdown.selectOption({ index: 2 });

    // Select Day
    let daydropdown = page.locator('xpath=/html/body/div[2]/div[2]/form/div/div[8]/select[1]');

    // Print selected value
    const dayvalue = await daydropdown.inputValue();
    console.log("selected date = " + dayvalue);

    // Count total number of days
    const dayoptions = page.locator('xpath=/html/body/div[2]/div[2]/form/div/div[8]/select[1]/option');

    // Method 1
    const daycount = await dayoptions.count();
    console.log("daycount = " + daycount);

    // Method 2
    await expect(dayoptions).toHaveCount(32);

});