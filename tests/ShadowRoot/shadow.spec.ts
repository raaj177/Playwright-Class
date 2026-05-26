
import { test, expect } from "@playwright/test";

test("Shadow DOM handling", async ({ page }) => {
    await page.goto("https://shop.polymer-project.org/",{waitUntil:"networkidle"});

    // It will not work because it is in shadow DOM
    // await page.locator('//a[text()="Men\'s Outerwear"]').click();

    // Correct way: Use locator with shadow DOM piercing
    await page.getByText("Men's Outerwear").nth(0).click();

});