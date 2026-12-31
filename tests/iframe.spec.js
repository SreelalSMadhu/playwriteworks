import { test, expect } from '@playwright/test';
test("Iframe Handling", async ({ page }) => {

  await page.goto("https://vinothqaacademy.com/iframe/");

  const allframes = await page.frames(); // get all frames

  console.log("Total no of frames = " + allframes.length); // to find the lenght of the iframe
      await page.waitForTimeout(2000);

  for (let f of allframes) {
    console.log("frameName = " + f.name()); // print each frame name
    console.log("frameURL = " + f.url());   // print each frame URL

  }

  // to access the iframe using name or URL
  const firstframe = await page.frame("employeetable"); //to loacate a specific iframe
  //another method
  //const firstframe = await page.frameLocator("xpath")

  await firstframe.locator("#nameInput").fill("abcd"); // fill name inside the first frame
  await page.waitForTimeout(2000);
});
//npx playwright test iframe.spec.js --headed --project=chromium