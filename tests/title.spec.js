import test, { expect } from "@playwright/test";expect
test('title verification',async({page})=>{
await page.goto('https://www.facebook.com/')
const actualtitle= await page.title()
console.log('page title is '+actualtitle)
await expect(page).toHaveTitle('Facebook – log in or sign up')

})
//npx playwright test title.spec.js --headed --project=chromium
// to show report --> npx playwright show-report