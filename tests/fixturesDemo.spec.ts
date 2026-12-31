import {customtest} from "../utils/fixtures";
import { expect } from "@playwright/test";


customtest("Fixtures demo",async({authenticatedPage, createOrder , testDataOrder})=>
{
    await authenticatedPage.goto("https://rahulshettyacademy.com/client");
    await authenticatedPage.locator('button[routerlink="/dashboard/myorders"]').click();
    await authenticatedPage.locator("tbody").waitFor();

    await expect(authenticatedPage.getByText(createOrder)).toBeVisible();

    //data
    console.log(testDataOrder.productName);
})