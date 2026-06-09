import test from "@playwright/test";

test("Drag-drop", async ({page})=>
    {
        await page.goto("https://jqueryui.com/droppable/");

        //source
        let source = await page.frameLocator('//iframe[@class="demo-frame"]').locator('//div[@id="draggable"]');

        //destination
        let destination = await page.frameLocator('//iframe[@class="demo-frame"]').locator('//div[@id="droppable"]')
        
        await page.waitForTimeout(2000)
        await source.dragTo(destination);
    
    })