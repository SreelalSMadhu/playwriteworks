import test from "@playwright/test";

test("Multiple Tab",async({context})=>{

    const page1=await context.newPage();
    await page1.goto("https://demo.automationtesting.in/Windows.html");

    const[newpage]=await Promise.all([
        context.waitForEvent("page"),
        page1.getByRole('button', { name: 'click' }).click()
    ]);

    await newpage.waitForLoadState(); 
    const nwtab_title=await newpage.title();
    console.log("NewTab Title: "+nwtab_title);
    await newpage.waitForTimeout(2000);
    await newpage.close();

    await page1.bringToFront();
    await page1.waitForTimeout(2000);
    const title=await page1.title();
    console.log("Page1 Tile: "+title);
})