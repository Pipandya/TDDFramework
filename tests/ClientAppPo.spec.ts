import {test,expect} from "@playwright/test";
import {customTest} from "../utils/test-base.js";

import {POManager} from "../pageObjects/POManager.js";
import fs from "node:fs";

test.describe.configure({ mode: 'serial' });

const dataSet = JSON.parse(
    fs.readFileSync(new URL("../utils/placeholderData.json", import.meta.url), "utf-8")
);
 
for (const [index, data] of dataSet.entries()) {
test(`Client App login Test #${index + 1} - ${data.productName} (${data.username})`, async ({ page }) => {
    const poManager = new POManager(page);
     const product = page.locator(".card-body");

    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(data.username,data.pwd);

    const dashBoardPage =poManager.getDashboardPage();
    await dashBoardPage.searchProductAddCart(data.productName);
    await dashBoardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();

    const ordersReviewPage = poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind","India");
    const orderId:any = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(orderId);
    await dashBoardPage.navigateToOrders();
    
    const ordersHistoryPage = poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(orderId);
    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

})
}

customTest("Client App login with fixtures",async({page,testDataForOrder}) => {
    const poManager = new POManager(page);
    // const product = page.locator(".card-body");

    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(testDataForOrder.username,testDataForOrder.pwd);

    const dashBoardPage = poManager.getDashboardPage();
    await dashBoardPage.searchProductAddCart(testDataForOrder.productName);
    await dashBoardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
    await cartPage.Checkout();
})
