import test from "@playwright/test";

test("Facebook Create account ", async ({ page }) => 
    {
    await page.goto("https://www.facebook.com/"); //facebook homepage

    await page.locator("//span[normalize-space(text())='Create new account']").click(); //click on create new account

    await page.locator("//label[normalize-space(text())='First name']").fill("Prince"); //enter first name

    await page.locator("//label[normalize-space(text())='Surname']").fill("Gupta"); //enter surname

    await page.locator("(//div[@class='x6s0dn4 x78zum5 x14ju556 x13fj5qh x1el4u5y'])[1]").click();
    await page.locator("//div[text()='1']").click();

    await page.locator("(//div[@class='x6s0dn4 x78zum5 x14ju556 x13fj5qh x1el4u5y'])[2]").click();
    await page.locator("//div[text()='January']").click();

    await page.locator("(//div[@class='x6s0dn4 x78zum5 x14ju556 x13fj5qh x1el4u5y'])[3]").click();
    await page.locator("//div[text()='1992']").click();


    //await page.locator("//span[text()='28']").click();
    // await page.locator("//span[text()='Day']").click();



    });