import { test, expect } from '@playwright/test';

test("multiple tab", async ({page, context }) => { // context --> to open multiple tabs in single browser window

  await page.goto("https://www.facebook.com");
  const title = await page.title();
  console.log("page 1 title is: " + title);

  const page2 = await context.newPage(); //to open another tab in the same browser window
  await page2.goto("https://www.google.com");
  const googletitle = await page2.title();
  console.log("page 2 title is: " + googletitle);

  await page2.close();

})