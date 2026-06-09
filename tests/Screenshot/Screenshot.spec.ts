import { test } from "@playwright/test";



test("Capturing screenshot", async ({page})=>
    {
        await page.goto("https://playwright.dev/");

        //halfpage screen shot 
        await page.screenshot({path:"screenshot/halfpage.png", fullPage: false})

         //Fullpage screen shot 
        await page.screenshot({path:"screenshot/Fullpage.png", fullPage: true})

       

        //screenshot of webelement 
        await page.locator('//a[@class="getStarted_Sjon"]').screenshot({
            path: "screenshot/element.png",
        });

         //time time 
        const TimeStap = Date.now();

        await page.locator('//a[@class="getStarted_Sjon"]').screenshot({
            path: `screenshot/element_${TimeStap}.png`,
        });

        //Exact date and time 
        const Time = new Date().toISOString().replace(/[:.]/g, '_');

        await page.locator('//a[@class="getStarted_Sjon"]').screenshot({
            path: `screenshot/element_${Time}.png`,
        });

    });