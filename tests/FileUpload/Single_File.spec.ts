import test from "@playwright/test";



//single file
test("single file upload ",async ({page})=>
    {
        await page.goto("https://www.way2automation.com/way2auto_jquery/registration.php#load_box");
        await page.locator('//input[@type="file"]').setInputFiles("/Users/princegupta/Downloads/image.png");
    })

//multi file upload 
test("Multi file upload ",async ({page})=>
    {
        await page.goto("https://www.way2automation.com/way2auto_jquery/registration.php#load_box");
        await page.locator('//input[@type="file"]').setInputFiles(["/Users/princegupta/Downloads/image.png","/Users/princegupta/Downloads/123.png"]);
    })

