import test from "@playwright/test";
import { log } from "node:console";

test("Amazon dropdown", async ({ page }) =>
    {
        await page.goto("https://www.amazon.in/");
        await page.getByRole("searchbox").pressSequentially("Samsung galaxy s24",{delay:100});

        //Click on first itemn from auto Suggest
        //await page.locator('//div[@id="sac-suggestion-row-1-cell-1"]').click();
        //second page click on first product
        //await page.locator('(//div[@class="aok-relative"])[1]').click();

        //print the total number of auto suggest list
        let list = await page.locator("//div[@id='sac-autocomplete-results-container']//div[@role='row']").all();
        log("Total is : "+list.length);

        for (let i of list )
        {
            log(await i.textContent())
            
        }
    })

    test("google", async ({page})=>
        {
            await page.goto("https://www.google.com/");
            await page.locator('[name="q"]').pressSequentially("Apple Mobile", {delay:100});
            let list = await page.locator('//div[@id="Alh6id"]//li').all();
            console.log("total is : " +list.length);
            console.log (await list[0].innerText());

            for(let i of list)
            {
                log(await i.innerText());
            }
        });

test("Table handling", async ({page})=>
    {
        await page.goto("https://money.rediff.com/gainers");

        //copture all the company name
        let companyNames = await page.locator('//table[@class="dataTable"]/tbody/tr/td[1]').all();
        console.log("Total comapny :"+companyNames.length);

        let allPrice = await page.locator('//table[@class="dataTable"]/tbody/tr/td[4]').all();
        console.log(allPrice.length);

        //print current price oof Modison
        for (let i=0; i<companyNames.length; i++)
        {
            if (await companyNames[i].textContent() === "Modison")
            {
                console.log("Current price of Modison: " + await allPrice[i].textContent());
                break;

            }
        }


    })

