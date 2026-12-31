import {test,expect} from "@playwright/test";
import {POManager} from "../pageObjects/POManager.js";

// import fs from "node:fs";

// test.describe.configure({ mode: 'serial' });
// const dataSet = JSON.parse(fs.readFileSync(new URL("../utils/placeholderData.json", import.meta.url), "utf-8"));


test('Amazon Login' ,async({ page }) => {
    const poManager = new POManager(page);
    const amazonloginPage = poManager.getAmazonLoginPage();
    await amazonloginPage.goTo();
    await amazonloginPage.validLogin();
    await amazonloginPage.searchProduct()
})

