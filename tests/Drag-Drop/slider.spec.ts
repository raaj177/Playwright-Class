import test, { expect } from "@playwright/test";

test("slider movment", async ({ page }) => 
    {
        await page.goto("https://jqueryui.com/slider/");

        //web element boggy
        let Boggy = await page.frameLocator('//iframe[@class="demo-frame"]').locator('//span[@class="ui-slider-handle ui-corner-all ui-state-default"]')

        //web element RailwayTrack
        let RailwayTrack = await page.frameLocator('//iframe[@class="demo-frame"]').locator('//div[@id="slider"]')

        // await expect(RailwayTrack).toBeVisible();
        
        //find the x and y cordinate of railway track 
        let box = await RailwayTrack.boundingBox();
        console.log(box);

        if (!box)
        {
            throw new Error ("There is no railway track")
        }

        //const x = box.x + box.width/2 //midle of the Railwaytrack
        const x = box.x + 100;
        const y = box.y; //there is no movment on y cordinate

       

        //Mouse action 
        await Boggy.hover();
        await page.mouse.down();
        await page.mouse.move(x,y);
        await page.waitForTimeout(2000) //for my visibel user we added 
        await page.mouse.up();


        
    });
test("abce player",async ({page})=>
    {
        await page.goto("https://iframely.com/docs/click-to-play")
        await page.frameLocator('(//iframe[@allow="autoplay *; encrypted-media *; ch-prefers-color-scheme *"])[1]').locator('(//div[@class="pw"])[1]').click();
        await page.pause();
        //await page.waitForTimeout(5000);

        //click on max button 
        await page.locator('(//span[@class="yt-icon-shape ytSpecIconShapeHost"])[6]').hover();
        await page.locator('(//span[@class="yt-icon-shape ytSpecIconShapeHost"])[6]').click();

        let CuePOint = await page.locator('//div[@class="ytProgressBarPlayheadProgressBarPlayheadDot"]');

        let cue = CuePOint.boundingBox();
        console.log(cue);
        
    
    })