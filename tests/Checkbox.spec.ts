import test from "@playwright/test";

test("checkbox check", async ({ page }) => {
	await page.goto("http://www.tizag.com/htmlT/htmlcheckboxes.php");
	await page.locator("(//input[@name='sports'])[1]").click();

    //validate if the checkbox is checked or not
    let isChecked = await page.locator("(//input[@name='sports'])[1]").isChecked();
    console.log(isChecked);

    //print values of all the checkboxes
    let allCheckboxes = await page.locator("(//input[@name='sports'])").getAttribute("football");
});

test("checkbox fill", async ({ page }) => {
	await page.goto("http://www.tizag.com/htmlT/htmlinput.php");
	await page.locator("(//input[@type='text'])[2]").fill("Prince");
});







