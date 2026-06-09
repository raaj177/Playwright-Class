import test from "@playwright/test";

test("Top deals", async ({page})=> 
    {
        await page.goto("https://www.flipkart.com/aw-base-new-inline-2025-at-store?pageUID=1780133385438");
        await page.waitForTimeout(5000);
        //await page.locator('//span[@role="button"]').click();

        await page.locator('//img[@src="https://rukminim2.flixcart.com/fk-p-flap/196/196/image/38cecf4cdc4a71f9.jpg?q=90"]').click();

        //let topDeal = await page.locator('//div[contains(@style,"aspect-ratio")]');

        //console.log(await page.locator("img").count());
        
        //console.log(await topDeal.length);
        
        //console.log("Total Deal " +topDeal.length);

        const products = page.locator('//div[contains(@style,"aspect-ratio")]');

const count = await products.count();
page.waitForTimeout(2000)

console.log(`Total Products: ${count}`);
        
        



    })