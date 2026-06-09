import {test, expect } from '@playwright/test';


test ("abc", async ({page})=>
    {
        await page.goto ("https://www.google.com/");
        await page.locator('//textarea[@name="q"]').pressSequentially("IPHONE 17 PRO",{delay:2000});
        await page.waitForTimeout(2000)

        

    })