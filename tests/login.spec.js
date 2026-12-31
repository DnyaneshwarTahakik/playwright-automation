
const { test, expect } = require('@playwright/test');

test.describe('SauceDemo Login Tests', () => {

    // TEST CASE 1: Verify login page title - PASS
    test('Verify login page title', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        await expect(page).toHaveTitle('Swag Labs');
    });

    // TEST CASE 2: Successful login - PASS
    test('Verify successful login', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        await page.locator('[data-test="username"]')
            .fill('standard_user');

        await page.locator('[data-test="password"]')
            .fill('secret_sauce');

        await page.locator('[data-test="login-button"]').click();

        await expect(page).toHaveURL(/inventory/);

        await expect(page.locator('.title'))
            .toHaveText('Products');
    });

    // TEST CASE 3: Invalid login - PASS
    test('Verify invalid login', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        await page.locator('[data-test="username"]')
            .fill('wrong_user');

        await page.locator('[data-test="password"]')
            .fill('wrong_password');

        await page.locator('[data-test="login-button"]').click();

        await expect(page.locator('[data-test="error"]'))
            .toBeVisible();
    });

    // TEST CASE 4: Empty login - PASS
    test('Verify empty login', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        await page.locator('[data-test="login-button"]').click();

        await expect(page.locator('[data-test="error"]'))
            .toBeVisible();
    });

    // TEST CASE 5: Incorrect page title - INTENTIONAL FAILURE
    test('Verify incorrect login page title', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        // Actual title is Swag Labs, so this assertion will fail
        await expect(page).toHaveTitle('Wrong Application Title');
    });

    // TEST CASE 6: Incorrect error message - INTENTIONAL FAILURE
    test('Verify incorrect login error message', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        await page.locator('[data-test="username"]')
            .fill('wrong_user');

        await page.locator('[data-test="password"]')
            .fill('wrong_password');

        await page.locator('[data-test="login-button"]').click();

        // Intentionally incorrect expected error message
        await expect(page.locator('[data-test="error"]'))
            .toHaveText('Invalid username or password');
    });

});