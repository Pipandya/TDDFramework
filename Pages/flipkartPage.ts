export class flipkartPage {

    searchBar = "//div[@class='lfFUxn']/div[1]//input[@class='nw1UBF v1zwn26']";
    serchString = "iphone 14 pro max";


 page:any;

    constructor(page:any){
        this.page = page;
    }

    async serchOnBar(){
        await this.page.locator(this.searchBar).fill(this.serchString);
    }
   
    async clickSearch(){
        await this.page.locator(this.searchBar).click();
    }

    //  async verifyErrorMsg(){
    //     return await this.page.locator(this.errMsg).isVisible();
    // }
}