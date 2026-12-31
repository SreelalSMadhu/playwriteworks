import test from "@playwright/test";
test('Locators',async({page})=>{
    await page.goto('https://register.rediff.com/register/register.php?')
    await page.getByRole('textbox',{name:"full Name"}).fill('lalu')
    await page.getByPlaceholder('Enter Rediffmail ID').fill('lalu123')
    await page.getByLabel('Female').click()
    await page.getByAltText('Rediffmail').click()
})