import { test } from "@playwright/test";

test("Counting iFrames", async ({ page }) =>
{
    await page.goto("https://www.w3schools.com/html/tryit.asp?filename=tryhtml_form_submit");

    //identify iframe -> webelement -> Perform the activity on the webelement
    await page.frameLocator('//iframe[@name="iframeResult"]').locator('//input[@id="fname"]').fill("Prince Gupta");
     //await page.locator('//input[@id="fname"]').fill("Prince");
   

    //await page.locator('//input[@id="lname"]').fill("Gupta")
    await page.frameLocator('//iframe[id="iframeResult"]').locator('//input[@id="lname"]').fill("Gupta");
    

});