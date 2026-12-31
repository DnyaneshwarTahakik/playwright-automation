
const { test, expect } = require('@playwright/test');

test.describe('SauceDemo Login Tests', () => {

    // Test Case 1: Verify login page title
    test('Verify login page title', async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await expect(page).toHaveTitle('Swag Labs');

    });

    
    // Test Case 2: Verify successful login
    test('Verify successful login', async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('[data-test="username"]')
            .fill('standard_user');

        await page.locator('[data-test="password"]')
            .fill('secret_sauce');

        await page.locator('[data-test="login-button"]')
            .click();

        await expect(page).toHaveURL(/inventory/);

        await expect(page.locator('.title'))
            .toHaveText('Products');

    });

    // Test Case 3: Verify invalid login
    test('Verify invalid login', async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('[data-test="username"]')
            .fill('wrong_user');

        await page.locator('[data-test="password"]')
            .fill('wrong_password');

        await page.locator('[data-test="login-button"]')
            .click();

        await expect(page.locator('[data-test="error"]'))
            .toBeVisible();

    });

    // Test Case 4: Verify empty login
    test('Verify empty login', async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('[data-test="login-button"]')
            .click();

        await expect(page.locator('[data-test="error"]'))
            .toBeVisible();

    });

});
