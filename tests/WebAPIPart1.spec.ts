import {test,expect,request} from '@playwright/test';

const loginPayload = {userEmail : "priyankapandya75@gmail.com",userPassword : "Vi@@n@12#"};
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};

let token:any;
let orderId:any;

test.beforeAll( async () => {
    const  apiContext = await request.newContext();
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
        data : loginPayload
    })
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    token = loginResponseJson.token;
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
    orderId = orderResponseJson.orders[0];
})


test.beforeEach( () => {

})

test('Place Order',async({page}) => {
    page.addInitScript(value => {
        window.localStorage.setItem('token',value);
    },token);
 
    const productname = 'ZARA COAT 3';
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator('button[routerlink="/dashboard/myorders"]').click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");

        for (let i = 0; i < await rows.count(); ++i) {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if (orderId?.includes(rowOrderId?.trim() ?? "")) {
                await rows.nth(i).locator("button").first().click();    
                break;
    }
}
    const orderIdDetail = await page.locator(".col-text").textContent();
    console.log("Order ID from order history:", orderId);
    console.log("Order ID from order details:", orderIdDetail);
    expect(orderId?.trim()).toContain(orderIdDetail?.trim());

    console.log("happy");
})

//verify if order is showing in history page
//precondition- create order
