import { test as baseTest } from '@playwright/test';

interface TestDataForOrder{
    username:string
    pwd:string
    productName:string
}

export const customTest = baseTest.extend<{testDataForOrder:TestDataForOrder}>({
        testDataForOrder: {
            username : "priyankapandya75@gmail.com",
            pwd : "Vi@@n@12#",
            productName:"ZARA COAT 3"
        }
    }
)