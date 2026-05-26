import test, { expect } from "@playwright/test";

test("Compare google title", async ({ page }) => 
{

    await page.goto("https://www.google.com/");

    let title = await page.title();
    
    //compare the title with expected value
    expect(title).toStrictEqual("Google");

    console.log(title);
    
  
});

test("Navigation of Gmail ", async ({ page }) => 
{

    await page.goto("https://workspace.google.com/intl/en-US/gmail/");

    
    
  
});