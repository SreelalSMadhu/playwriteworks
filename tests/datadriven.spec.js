import { test, expect } from '@playwright/test';
import testdata from '../Utils/testdata.json';

test.describe("Login Test", function ()
{

    for (let data of testdata)
    {
        test(`Swag login ${data.email}`, async ({ page }) =>
        {
            await page.goto("https://www.saucedemo.com/")
            await page.getByPlaceholder("Username").fill(data.email);
            await page.getByPlaceholder("Password").fill(data.pass);
            await page.waitForTimeout(2000);
            await page.locator("#login-button").click();
        });
    }
});