import { DashboardPage } from "./DashboardPage";
import { LoginPage } from "./LoginPage";
import { OrdersHistoryPage } from "./OrdersHistoryPage";
import { OrdersReviewPage } from "./OrdersReviewPage";
import { AmazonLoginPage } from "./AmazonLoginPage";
import {CartPage} from "./CartPage";
import { Page } from "@playwright/test";

export class POManager
{
    loginPage:LoginPage;
    dashboardPage : DashboardPage;
    ordersHistoryPage : OrdersHistoryPage;
    ordersReviewPage : OrdersReviewPage;
    cartPage: CartPage;
    amazonLoginPage: AmazonLoginPage;
    page:Page;

    constructor(page:Page){
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.ordersHistoryPage = new OrdersHistoryPage(this.page);
        this.ordersReviewPage = new OrdersReviewPage(this.page);
        this.amazonLoginPage = new AmazonLoginPage(this.page);
        this.cartPage = new CartPage(this.page);
    }

getLoginPage()
{
    return this.loginPage;
}

getCartPage()
{
    return this.cartPage;
}

getDashboardPage()
{
    return this.dashboardPage;
}

getOrdersHistoryPage()
{
    return this.ordersHistoryPage;
}

getOrdersReviewPage()
{
    return this.ordersReviewPage;
}

getAmazonLoginPage()
{
    return this.amazonLoginPage;
}

}