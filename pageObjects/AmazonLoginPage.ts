import {expect} from "@playwright/test";
import { Locator, Page } from "@playwright/test";

export class AmazonLoginPage
{
    page : Page;
    mobile : Locator;
    password : Locator;
    helloHover: Locator;
    signInButtonAmazon : Locator;
    continue1 : Locator;
    search : Locator;
    searchButton : Locator;

     constructor(page:Page)
    {
        this.page = page;
        this.helloHover = page.locator('#nav-line-1-container');
        this.signInButtonAmazon = page.locator("//span[@class='nav-action-inner']");
        this.mobile =  page.locator("//input[@name='email']");
        this.password =  page.locator("#userPassword")
        this.continue1 = page.locator("//button[@type='submit']");
        this.search = page.locator("input[placeholder='Search Amazon.in']");
        this.searchButton = page.locator("#nav-search-submit-button");
    }

    async validLogin(){
        await this.helloHover.hover();
        //await this.signInButtonAmazon.click();
        //await this.mobile.fill(username);
        //await this.page.waitForLoadState('networkidle');
    }

    async goTo(){
        await this.page.goto("https://www.amazon.in/");
    }

    async searchProduct(){
         await this.continue1.click();
         await this.search.fill("motorola edge 70 fusion");
         await this.searchButton.click();
    }
}