import {test,expect} from '@playwright/test';

test('Playwright special locators' , async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("123");
    await page.getByRole("button",{name:'Submit'}).click();
   // await page.getByText("Sucess! The form has been submited sucessfully!.").isVisible();
    await expect(page.getByText(" The Form has been submitted successfully!.")).toBeVisible({timeout : 10_000});
    await page.getByRole("link",{name:"Shop"}).click();
    await page.locator("app-card").filter({hasText : 'Nokia Edge'}).getByRole("button").click();
    await page.pause();
})

test.only('Playwright timeout locators' , async ({page}) => {
    //test.setTimeout(60000);
    const slowExpect = expect.configure({timeout:9000});
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("123");
    await page.getByRole("button",{name:'Submit'}).click();
   // await page.getByText("Sucess! The form has been submited sucessfully!.").isVisible();
    await slowExpect(page.getByText(" The Form has been submitted successfully!.")).toBeVisible({timeout : 10_000});
    await page.getByRole("link",{name:"Shop"}).click();
    await expect(page.locator(".my-4").first()).toHaveText("Shop");
    await page.locator("app-card").filter({hasText : 'Nokia Edge'}).getByRole("button").click();
    await page.pause();
})