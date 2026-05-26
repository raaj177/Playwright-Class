import test from "@playwright/test";


test("google auto suggest", async ({ page }) =>
    {
        await page.goto("https://www.google.com/");
        
        await page.locator("//input[@name='q']").fill("hello Kitty");
        await page.waitForTimeout(2000);

        //print totakl number 
        
        await page.locator("//ul[@role='listbox']//li").count();

        //print text 

        //print the all the values in the auto suggest list
        let autoSuggestList = await page.locator("//ul[@role='listbox']//li").allTextContents();
        console.log(autoSuggestList);

    });