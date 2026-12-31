
import { test as base, expect, Page ,request} from '@playwright/test';

type OrderData = {
    token: string;
    orderId: string;
};

type MyFixtures = {
    authenticatedPage: Page,
    createOrder : OrderData,
    testDataOrder : any
};

const loginPayload = {userEmail : "priyankapandya75@gmail.com",userPassword : "Vi@@n@12#"};
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};



export const customtest = base.extend<MyFixtures>({

    authenticatedPage: async ({ browser }, use) => {

        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator("#userEmail").fill("priyankapandya75@gmail.com");
        await page.locator("#userPassword").fill("Vi@@n@12#");
        await page.locator("[value='Login']").click();
        await expect(page.locator(".card-body").first()).toBeVisible();
        await use(page);
       // await context.close();
    },
    createOrder : async ({} , use) => {
       const  apiContext = await request.newContext();
           const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
               {
               data : loginPayload
           })
           expect(loginResponse.ok()).toBeTruthy();
           const loginResponseJson = await loginResponse.json();
           const token = loginResponseJson.token;
           console.log(token);
       
       //create Order
           const orderRes = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",{
               data:orderPayLoad,
               headers:{
                         'Authorization':token,
                         'Content-Type':'application/json'
               }
           })
           const orderResponseJson = await orderRes.json();
           console.log(orderResponseJson);
           let orderId = orderResponseJson.orders[0];
           console.log(orderId); 

           await use({token,orderId});
           await apiContext.dispose();
    },

    testDataOrder:{
        productName : "ADIDAS",
        userEmauil : "priyanka55@gmail.com",
        userPWD:"LearnPA@YWrigh"
    }
});
