import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto("https://demo.automationtesting.in/Alerts.html");
});

// Simple Alert
test("simple alert", async ({ page }) => {
  // Handle the alert popup, page.on Listen for popup and handle it.
  page.on('dialog', async dlg => {
    // console.log(dlg.type());                        // Print alert type
    expect(dlg.type()).toContain("alert");             // Verify that the popup is a simple alert or not
    // console.log(dlg.message());                     // Print alert message
    expect(dlg.message()).toContain("I am an alert box!"); // Verify alert text
    await page.waitForTimeout(2000);
    await dlg.accept();                                // Click OK on alert
  });

  // Click the button to display an alert
  await page.getByRole("button", { name: "click the button to display an alert box:" }).click();
});

// Confirm alert
test("confirmation alert", async ({ page }) => {
  await page.getByRole("link", { name: "Alert with OK & Cancel" }).click();
  page.on("dialog", async dlg => {
    // listen and handle popup
    expect(dlg.type()).toContain("confirm");           // verify type of alert - confirm or not
    console.log(dlg.message());                        // Print alert message
    expect(dlg.message()).toContain("Press a Button !"); // verify popup text
    await page.waitForTimeout(2000);
    dlg.accept();
    // dialog.dismiss();                               // click Cancel (optional)
  });

  await page.getByRole("button", { name: "click the button to display a confirm box" }).click();
  await expect(page.locator("#demo")).toHaveText("You pressed Ok"); // verify popup text after clicking
});
//page.on()handle multiple alerts
//page.once()handle alert only once
//Prompt Alert
  let inputvalue = "arya";
  test.only("prompt alert", async ({ page }) => {
  await page.getByRole("link", { name: "Alert with Textbox" }).click();

  page.on('dialog', async dialog => {
  // listen and handle popup
  expect(dialog.type()).toContain('prompt');                 // verify type of alert - prompt or not
  console.log(dialog.message());                             // Print alert message
  expect(dialog.message()).toContain('Please enter your name'); // verify popup text
  await page.waitForTimeout(2000);
  await dialog.accept(inputvalue);                           // enter value & click OK    // dialog.dismiss();
});

  await page.getByRole("button", { name: "click the button to demonstrate the prompt box" }).click();
  await expect(page.locator("#demo1")).toHaveText(`Hello ${inputvalue} How are you today`);  //backtick ``
});