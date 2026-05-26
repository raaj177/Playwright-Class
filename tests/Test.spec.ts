import { expect, test } from "@playwright/test";
import { log } from "node:console";
import { after } from "node:test";


test("Test check", async ({ page }) => {

    await page.goto("https://www.google.com/");
    page.title();

    let title = await page.title();
    console.log(title);

    //compare title with expected value
    expect(title).toStrictEqual("Google")

    expect(title).toBe("Google");

    
});

test("website check", async ({page})=>
{
    await page.goto("https://workspace.google.com/products/gmail/?from=gafb-gmail-def-en");
    await page.waitForTimeout(2000);
    await page.goBack();
    await page.waitForTimeout(2000);
    await page.goForward();
    await page.waitForTimeout(2000);
    await page.reload();

});

test("Facebook Email Section", async ({ page }) => {
    await page.goto("https://www.facebook.com/");
    await page.locator('//input[@id="_R_1h6kqsqppb6amH1_"]').fill("Princegupta177@gmail.com")
    await page.waitForTimeout(3000);
});

test("Flipkar search", async ({ page }) => {
    await page.goto("");
    await page.locator('(//input[@name="q"])[1]').fill("iPhone 14 Pro Max");
    await page.waitForTimeout(2000);


})

test("Zoho Signup", async ({ page }) => {
    await page.goto("https://www.zoho.com/signup.html");
    await page.locator('//input[@id="email"]').fill("princegupta1777@gmail.com");
    await page.waitForTimeout(2000);

    await page.locator('//input[@id="password"]').fill("Prince@123$$");
    await page.waitForTimeout(2000);

    await page.locator('//input[@name="rmobile"]').fill("9699966971")
    await page.waitForTimeout(2000);

    await page.locator('(//input[@class="signupbtn"])[1]').click();
    await page.waitForTimeout(2000);
})

test("Tizag Checkbox", async ({page})=>
    {
        await page.goto("http://www.tizag.com/htmlT/htmlcheckboxes.php");
        let isChecked = await page.locator('(//input[@name="sports"][@value="football"])[1]').isChecked();
        console.log(isChecked);

        if (isChecked == false)
        {
            await page.locator('(//input[@name="sports"][@value="football"])[1]').click();
            console.log("Clicked Checkbox");
            
        }
        let after = await page.locator('(//input[@name="sports"][@value="football"])[1]').isChecked();
        console.log(after);

        //fetch the text of the label of the checkbox
        let checkboxValue = await page.locator('(//input[@name="sports"][@value="football"])[1]').getAttribute("value");
        console.log(checkboxValue);
    }
)

test("Wikipedia Search", async ({page})=>
{
    await page.goto("https://www.wikipedia.org/");
    await page.locator('//select[@name="language"]').click();

    //get bt index
    await page.locator('//select[@name="language"]').selectOption({index: 3});  
    await page.waitForTimeout(4000); 

    //get by text 
    await page.locator('//select[@name="language"]').selectOption("Asturianu");  
    await page.waitForTimeout(4000); 

    //get by value
    await page.locator('//select[@name="language"]').selectOption("hi")
    await page.waitForTimeout(4000); 
   
})

test("Multi Dropdown", async ({page})=>
    {
        // The original line was incorrect: page.goto returns a Promise<Response|null>, not a locator.
        // If the intention was to click a combobox after navigation, first navigate, then click the locator.
        await page.goto("https://vinothqaacademy.com/drop-down/");
        await page.locator('(//span[@role="combobox"])[3]').click();
        await page.waitForTimeout(5000)
        await page.locator('//select[@name="programming"]').selectOption(["PYTHON", "JAVASCRIPT"]);
        // await page.locator('(//span[@role="combobox"])[3]').selectOption("PYTHON");
        await page.waitForTimeout(5000)


    })

    test("Multi Dropdown list Count  ", async ({page})=>
    {
        await page.goto("https://vinothqaacademy.com/drop-down/");
        let count = await page.locator('//select[@name="programming"]/option').all();
        console.log("Total is "+count.length);

    })

    test("Multi Names", async ({page})=> {
        await page.goto("https://vinothqaacademy.com/drop-down/");
        let options = await page.locator('//select[@name="programming"]/option').all();

        console.log(await options[0].textContent());

        //print all list name 
        for (let i of options){
            console.log(await i.textContent());
            
        }
        
    }); 

    test("Multi ABC ", async ({page})=>
        {
            await page.goto("https://www.htmlelements.com/demos/dropdownlist/multiple-selection/index.htm");
            await page.locator("//span[@smart-id='dropDownButton']").click();
            let count = await page.locator('//div[@role="listbox"]/smart-list-item').all();
            log("Total is "+count.length);

            //print all the list name 
            for (let i of count )
            {
                console.log(await i.textContent());
                
            }

        })

    test("M_List", async ({ page }) =>
        {
            await page.goto("https://primereact.org/multiselect/");
            await page.locator('.p-icon.p-multiselect-trigger-icon.p-c').nth(0).click();
            await page.waitForTimeout(2000);

            //print the total count 
            let options = await page.locator('//ul[@class="p-multiselect-items p-component"]/li').all();
            log("Total is "+options.length);


            //print all the names 
            for (let i of options)
            {
                log(await i.textContent())
            }
            
        });

test("Google Auto Suggest", async ({ page }) =>
    {
        await page.goto("https://www.google.com/");
        //await page.locator("//input[@id='APjFqb']").fill("Best Mobile");
        // await page.getByRole('combobox').fill("Best Mobile");
        // await page.waitForTimeout(2000);

        //typing text slowly
        await page.getByRole('combobox').pressSequentially("Best Mobile", {delay: 100});
        await page.waitForTimeout(2000);

    })

    

