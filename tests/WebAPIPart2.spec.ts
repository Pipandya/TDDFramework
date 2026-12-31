import {test,expect,request} from '@playwright/test';
let webContext: any;

test.beforeAll( async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("priyankapandya75@gmail.com");
    await page.locator("#userPassword").fill("Vi@@n@12#");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path:'state.json'});
    webContext = await browser.newContext({storageState:'state.json'}); 
})

test.only('fullflow',async() => {
    const email = "priyankapandya75@gmail.com";
    const productname = 'ZARA COAT 3';
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const product = page.locator(".card-body");
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
    const count1 = await product.count();
    for(let i = 0; i < count1; ++i){
        if (await product.nth(i).locator("b").textContent() === productname){
            //add the product to cart
            await product.nth(i).locator("text= Add To Cart").click();
            break;
            }
        }
})

test.only('Test case2',async() => {
    const email = "priyankapandya75@gmail.com";
    const productname = 'ZARA COAT 3';
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const product = page.locator(".card-body");
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);

})
