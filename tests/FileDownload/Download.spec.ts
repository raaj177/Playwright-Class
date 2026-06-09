import test, { expect } from "@playwright/test";

test("File download", async ({page})=>
{
    await page.goto("");

    //wait for event for download
    const downloadPromis = page.waitForEvent('download');

    //click on file download
    await page.locator('').click();

    //validate the the download
    let Download = await downloadPromis;

    //perform validation 
    expect (await Download.failure()).toBeNull();






})