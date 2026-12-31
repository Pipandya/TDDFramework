import{test,expect} from "@playwright/test";

test('Security test request intercept', async ({ page }) => {
    // 1. Login
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("priyankapandya75@gmail.com");
    await page.locator("#userPassword").fill("Vi@@n@12#");
    await page.locator("[value='Login']").click();
    await page.locator(".card-body b").first().waitFor();

    // 2. Navigate to the My Orders page
    await page.locator('button[routerlink="/dashboard/myorders"]').click();
    await page.locator("tbody").waitFor();

    // 3. Intercept the order details request with an unauthorized order ID
    await page.route(
        "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({
            url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6"
        })
    );

    // 4. Click the first order's "View" button (fixed 'button' spelling + .first())
    await page.locator("button:has-text('View')").first().click();

    // 5. Verify the unauthorized message (case-insensitive)
    await expect(page.getByText("You are not authorize to view this order", { exact: false })).toBeVisible();
});