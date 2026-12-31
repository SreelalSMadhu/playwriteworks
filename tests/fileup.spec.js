import { test, expect } from '@playwright/test';

test("singlefile", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  await page.mouse.wheel(0, 2000);

  const single = page.locator("#singleFileInput");
  await single.setInputFiles("C:\\Users\\sreel\\Downloads\\Vivek Vijayan - Software Tester Resume.pdf");
  await page.waitForTimeout(2000);//to scroll down the webpage

  const multiple = page.locator("#multipleFilesInput");
  // for multiple files
  await multiple.setInputFiles([
    "C:\\Users\\sreel\\Downloads\\Vivek Vijayan - Software Tester Resume.pdf",
    "C:\\Users\\sreel\\Downloads\\Vivek Vijayan - Software Tester Resume.pdf"
  ]);

  await page.waitForTimeout(2000);
});