import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => { // test.beforeEach is used to run this block of code befor...
  await page.goto("https://register.rediff.com/register/register.php?FormName=");
})

test("URL verify", async ({ page }) => {
  await expect(page).toHaveURL("https://register.rediff.com/register/register.php?FormName=");
})

test("title verify", async ({ page }) => {
  await expect(page).toHaveTitle("Rediffmail Free Unlimited Storage");
})

test("checkbox ischecked", async ({ page }) => {
  await expect(page.getByRole("radio",{ name: "Male" , exact: true})).toBeChecked()
})

// test("Create my account button disable", async ({ page }) => {
//   await expect(page.locator("#Register")).toBeDisabled();
// });

test("Create my account button enable", async ({ page }) => {
  await expect(page.locator("#Register")).toBeEnabled()
})

test("field editable", async ({ page }) => {
  await expect(page.getByPlaceholder("Enter your full name")).toBeEditable()
})
test('Logo visibility',async({page})=>{
    await expect(page.getByTitle("Rediffmail")).toBeVisible()
})

test('Nonretrying assertions',async()=>{
    
    let ab='Welcome'
    expect(ab).toBe('Welcome')

    let falsevalue= null;
    expect(falsevalue).toBeFalsy();

    let Password ='abc'
    expect (Password).toBeTruthy();

    let nullvalue= null
    expect(nullvalue).toBeNull()

    let message='account successfully created'
    expect(message).toContain('created')
})











