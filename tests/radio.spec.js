import { test, expect } from '@playwright/test';
import { exec } from 'node:child_process';

// test.beforeEach runs before every test in this file
test.beforeEach(async ({ page }) => {
    await page.goto("https://register.rediff.com/register/register.php?FormName=");
});

test("Radio button", async ({ page }) => {

    let femaleradio = page.getByLabel("Female"); //locating the radio button
    let femalecheck = await femaleradio.click()//isChecked() can be used to verify radio button is checked or not, return true/false

    // If NOT selected, click to select it
    if (femalecheck == false) {
        await femaleradio.check();
    }
    else {
        console.log("Female radio button is already selected");
    }

    await page.waitForTimeout(2000);

    // Assertion → verify that the radio button is selected
    await expect(femaleradio).toBeChecked();

    

});