import test from "@playwright/test";

test("should have the correct title", async ({ page }) => 
    
    {
        await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");
        await page.locator("//a[text()='Get a new Rediffmail ID']").click();
        
        await page.locator("//select[contains(@name,'DOB_Day')]").selectOption("28");

        await page.locator("//select[contains(@name,'DOB_Month')]").selectOption("01");

        await page.locator("//select[contains(@name,'DOB_Year')]").selectOption("1992");



       


    });