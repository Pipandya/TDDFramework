
import {test,expect,request} from '@playwright/test';
import { customtest } from '../utils/fixtures';

const loginPayload = {userEmail : "priyankapandya75@gmail.com",userPassword : "Vi@@n@12#"};
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};

let token:any;
let orderId:any;


customtest('Place Order',async({page,createOrder}) => {
    //console.log(createOrder.token);
    await page.addInitScript(value => {
        window.localStorage.setItem('token',value);
    },createOrder.token);
 
    const productname = 'ZARA COAT 3';
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator('button[routerlink="/dashboard/myorders"]').click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");

    await page.locator("tbody tr").filter({hasText:createOrder.orderId})
        .getByRole("button",{name:"View"}).click();
        
    const orderIdDetail = await page.locator(".col-text").textContent();
    console.log("Order ID from order history:", orderId);
    console.log("Order ID from order details:", orderIdDetail);
    expect(createOrder.orderId?.trim()).toContain(orderIdDetail?.trim());

    console.log("happy");
})

//verify if order is showing in history page
//precondition- create order
