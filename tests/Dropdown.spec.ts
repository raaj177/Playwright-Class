
import test from "@playwright/test";

test("checkbox check", async ({ page }) => {
    await page.goto("https://www.wikipedia.org/");

    //select the dropdown value by index
    await page.locator("//select[id='searchLanguage']").selectOption({index:0});

    //select by text 
    await page.locator("//select[id='searchLanguage']").selectOption("Asturianu");

    //by value 
    await page.locator("//select[id='searchLanguage']").selectOption("bn");



});