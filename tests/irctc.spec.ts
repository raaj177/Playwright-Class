import test from "@playwright/test";
import { log } from "node:console";

test("should have the correct title", async ({ page }) =>
    {

        await page.goto("https://www.irctc.co.in/nget/train-search",{waitUntil:"domcontentloaded"}); //url of irctc

        let isCheckboxChecked = await page.locator("//label[text()='Flexible With Date']").isChecked();
        console.log("Flexible With Date is :" +isCheckboxChecked);

        if (isCheckboxChecked===false) {
            await page.locator("//label[@for='dateSpecific']").click();

        } else {
            console.log("checkbox is already checked");
        }
        
        let isPassBookingChecked = await page.locator("//label[@for='passBooking']").isChecked();
        console.log("Concession is :" +isPassBookingChecked);
        
        if (isPassBookingChecked == false) {

            //await page.locator("//label[@for='passBooking']").click({ force: true });
            let passBookingLabel = await page.locator("//label[@for='passBooking']");
            await passBookingLabel.evaluate(el => {
                (el as HTMLElement).click();
                console.log(passBookingLabel);
                
            });
            
        

        }

    });



