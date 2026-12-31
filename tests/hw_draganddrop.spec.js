import test from "@playwright/test";

test("Drag and Drop Program",async({page})=>{

    await page.goto("https://testautomationcentral.com/demo/drag_and_drop.html");

    const src=await page.locator('#draggable');
    const des=await page.locator('#droppable');
    await src.dragTo(des);
    await page.waitForTimeout(2000);
})