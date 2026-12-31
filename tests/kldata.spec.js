import { test, expect } from '@playwright/test';
import testdata from '../Utils/kl.json';

test.describe("Login Test", function ()
{

    for (let data of testdata)
    {
        test(`Swag login ${data.email}`, async ({ page }) =>
        {
            await page.goto("https://keralaproperty.in/member/login/")
            await page.getByRole('textbox').fill(data.email);
            await page.locator('#upass').fill(data.pass);
            await page.waitForTimeout(2000);
            await page.locator('#sub_logbtn').click();
        });
    }
});