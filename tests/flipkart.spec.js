// import {test,expect} from "@playwright/test";
// import {LoginPage} from "../pageObjects/LoginPage.js";
// import { DashboardPage } from "../pageObjects/DashboardPage.js";





// test('Page playwright declaration' , async ({page})=> 
// {
//     await page.goto('https://www.google.com');
//     console.log(await page.title());
//     await expect (page).toHaveTitle(/Google/);
// });
// test('loginwithclient',async({page}) =>
// {
//     await page.goto("https://rahulshettyacademy.com/client");
//     await page.locator("#userEmail").fill("priyankapandya75@gmail.com");
//     await page.locator("#userPassword").fill("Vi@@n@12#");
//     await page.locator("[value='Login']").click();
//    // await page.waitForLoadState('networkidle');
//     await page.locator(".card-body b").first().waitFor();
//    // await page.locator(".card-body b").last().waitFor();
//     const titlePages = await page.locator(".card-body b").allTextContents();
//     console.log(titlePages);

// })

// test('select drop down' , async({page}) => 
// {
//     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
//     const uname = page.locator('#username');
//     const signin = page.locator('#signInBtn');
//     const blinkText = page.locator("[href*= 'documents-request']");
//     const dropDown = page.locator('select.form-control');
//     await dropDown.selectOption("consult");
//     await page.locator('.radiotextsty').last().click();
//     await page.locator('#okayBtn').click();
//     await expect(page.locator('.radiotextsty') .last()).toBeChecked();
//     console.log(await page.locator('.radiotextsty') .last().isChecked());
//     await page.locator('#terms').click();
//     await expect(page.locator('#terms')).toBeChecked();
//     await page.locator('#terms').uncheck();
//   //  const isSelected = await page.locator('#terms').isChecked();
//     await expect(await page.locator('#terms').isChecked()).toBeFalsy();
//     await expect(blinkText).toHaveAttribute("class" , "blinkingText");
//    // await page.pause();
// })

// test("child window handling",async ({browser}) =>
// {
//     const context = await browser.newContext();
//     const page = await context.newPage();
//     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
//     const docLink = page.locator("[href*= 'documents-request']");
//     const [newPage] = await Promise.all([
//         context.waitForEvent('page'),
//         docLink.click(),
//     ])
//     const text = await newPage.locator(".red").textContent();
//     const arrText = text.split("@");
//     const domain = arrText[1].split(" ")[0];
//     console.log(domain);

//     await page.locator("#username").fill(domain);
//     console.log(await page.locator("#username").textContent());
//     await page.pause();

// })

// test.only('fullflow',async({page}) => {
//     const username = "priyankapandya75@gmail.com";
//     const pwd = "Vi@@n@12"
//     const productname = 'ZARA COAT 3';
//     const product = page.locator(".card-body");

//     const loginPage = new LoginPage(page);
//     await loginPage.goTo();
//     await loginPage.validLogin(username,pwd);


//     const dashBoardPage = new DashboardPage(page);
//     await dashBoardPage.searchProductAddCart(productname);
//     await dashBoardPage.navigateToCart();


//     await page.locator("div li").first().waitFor();
//     const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
//     expect(bool).toBeTruthy();
//     await page.locator("text=Checkout").click();
//     await page.locator("[placeholder*='Country']").pressSequentially("ind",{delay : 100});
//     const dropDown = page.locator(".ta-results");
//     await dropDown.waitFor();
//     const optionCount = await dropDown.locator("button").count();
//         for (let i=0; i<optionCount;++i){
//             const text = await dropDown.locator("button").nth(i).textContent();
//             if(text === " India"){
//                 await dropDown.locator("button").nth(i).click();
//                 break;
//             }
//         }
//     // expect(page.locator(".user__name mt-5 [type='text']").first()).toHaveText(email);
//     await page.locator(".action__submit").click();
//     //  expect(page.locator("hero-primary")).toHaveText(" Thankyou for the order. ");
//     const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
//     console.log(orderId);

//     await page.locator('button[routerlink="/dashboard/myorders"]').click();
//     await page.locator("tbody").waitFor();

//     const rows = await page.locator("tbody tr");
//         for (let i = 0; i < await rows.count(); ++i) {
//             const rowOrderId = await rows.nth(i).locator("th").textContent();
//             if (orderId?.includes(rowOrderId?.trim() ?? "")) {
//                 await rows.nth(i).locator("button").first().click();    
//                 break;
//     }
// }
//     const orderIdDetail = await page.locator(".col-text").textContent();
//     console.log("Order ID from order history:", orderId);
//     console.log("Order ID from order details:", orderIdDetail);
//     expect(orderId?.trim()).toContain(orderIdDetail?.trim());

//     console.log("happy");
//     await page.pause();
// })
  
 
// test('@Web Test Client App login', async ({ page }) => {
//    //js file- Login js, DashboardPage
//    const email = "priyankapandya75@gmail.com";
//    const productName = 'ZARA COAT 3';
//    const products = page.locator(".card-body");
//    await page.goto("https://rahulshettyacademy.com/client");
//    await page.getByPlaceholder("email@example.com").fill(email);
//    await page.getByPlaceholder("enter your passsword").fill("Vi@@n@12#");
//    await page.getByRole('button',{name:"Login"}).click();
//    await page.waitForLoadState('networkidle');
//    await page.locator(".card-body b").first().waitFor();
   
//    await page.locator(".card-body").filter({hasText:"ZARA COAT 3"})
//    .getByRole("button",{name:"Add to Cart"}).click();
 
//    await page.getByRole("listitem").getByRole('button',{name:"Cart"}).click();
 
  
//    await page.locator("div li").first().waitFor();
//    await expect(page.getByText("ZARA COAT 3")).toBeVisible();
 
//    await page.getByRole("button",{name :"Checkout"}).click();
//    await page.pause();
//    await page.getByPlaceholder("Select Country").pressSequentially("ind");
 
//    await page.getByRole("button",{name :"India"}).nth(1).click();
//    await page.getByText("PLACE ORDER").click();
 
//    await expect(page.getByText("Thankyou for the order.")).toBeVisible();
  
// })