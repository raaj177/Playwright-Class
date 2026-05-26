import test from "@playwright/test";

test("slider moment", async ({ page }) => 
    {
        await page.goto("https://jqueryui.com/slider/");
        
    });