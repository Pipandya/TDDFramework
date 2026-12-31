import {test,expect} from '@playwright/test';
import { customtest } from '../utils/fixtures';

const fakePayloadOrders = {data : [] , message: "No Orders"} ; 

customtest("Network Response Intercept" , async({authenticatedPage}) => {
    
    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
             const response = await route.fetch();
             await route.fulfill({response , json : fakePayloadOrders});
        }
    )

 await Promise.all([
    authenticatedPage.waitForResponse(
      "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*"
    ),
    authenticatedPage.locator('button[routerlink="/dashboard/myorders"]').click(),
  ]);
    const emptyMessage = await authenticatedPage.locator(".mt-4");
    console.log(await emptyMessage.textContent());
    await expect(emptyMessage).toContainText("You have No Orders to show at this time.");

})