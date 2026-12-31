import {test} from "@playwright/test";

import data from '../utils/logindata.json'

test("Swag login",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.getByPlaceholder("Username").fill(data,email)
    await page.getByPlaceholder("Password").fill(data,pass)
    await page.locator("#login-button").click()
})