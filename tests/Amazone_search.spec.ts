import test from "@playwright/test";

test("Search Mobile", async ({ page }) => {
    await page.goto("https://www.amazon.in/");

    
    await page.getByRole("searchbox").fill("Mobile");

    //Click on search icon 
    await page.locator('//input[@value="Go"]').click();

    //wait for the see all button visible 
    await page.locator('(//span[text()="See more"])[2]').waitFor({
    state: 'visible'
});
    //click on See more button 
    await page.locator('(//span[text()="See more"])[2]').click();

    // await page.waitForTimeout(4000)

    const listMobile = page.locator("//div[@id='brandsRefinements']//li");

    console.log("Total Mobile Brandh is : ",await listMobile.count());

   const brands = page.locator("//div[@id='brandsRefinements']//li");

        console.log(await brands.allInnerTexts());

   await page.locator("//span[text()='Nokia']/preceding-sibling::div").click();

   //select the price based on mouse drag and drop 

   //wait for slider load 
   await page.waitForSelector('//input[@aria-label="Minimum price"]');

   //boggy
    const MinBoggy = page.locator('//div[@class="a-section s-range-input-container s-lower-bound aok-relative"]');
    const MaxBoggy = page.locator('input[aria-label="Maximum price"]');

   const box = await MinBoggy.boundingBox();
   console.log(box);

   if(!box)
   {
         throw new Error ("Min slider Point Not there")
   }
   
  await MinBoggy.getAttribute('aria-valuetext')

//    //move slider towards right
//    const x = box.x + 80;
//    const y = box.y + box.height/2;

//    //mouse action 
//    await MinBoggy.hover({ force: true });
//    await page.mouse.down();
//    await page.mouse.move(x,y);
//    await page.waitForTimeout(2000);
//    await page.mouse.up();




// Move to the left edge where the handle starts
await page.mouse.move(box.x + 2, box.y + box.height / 2);
await page.mouse.down();

// Drag smoothly
await page.mouse.move(
  box.x + 100,
  box.y + box.height / 2,
  { steps: 20 }
);

await page.waitForTimeout(5000)

await MinBoggy.getAttribute('aria-valuetext')

   

   
});