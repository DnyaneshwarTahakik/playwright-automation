# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> SauceDemo Login Tests >> Verify incorrect login page title
- Location: tests\login.spec.js:58:5

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected: "Wrong Application Title"
Received: "Swag Labs"
Timeout:  5000ms

Call log:
  - Expect "toHaveTitle" with timeout 5000ms
    13 × locator resolved to <html lang="en">…</html>
       - unexpected value "Swag Labs"

```

```yaml
- text: Swag Labs
- main:
  - form "Login":
    - textbox "Username"
    - textbox "Password"
    - button "Login"
  - heading "Accepted usernames are:" [level=4]
  - text: standard_user locked_out_user problem_user performance_glitch_user error_user visual_user
  - heading "Password for all users:" [level=4]
  - text: secret_sauce
```

# Test source

```ts
  1  | 
  2  | const { test, expect } = require('@playwright/test');
  3  | 
  4  | test.describe('SauceDemo Login Tests', () => {
  5  | 
  6  |     // TEST CASE 1: Verify login page title - PASS
  7  |     test('Verify login page title', async ({ page }) => {
  8  |         await page.goto('https://www.saucedemo.com/');
  9  | 
  10 |         await expect(page).toHaveTitle('Swag Labs');
  11 |     });
  12 | 
  13 |     // TEST CASE 2: Successful login - PASS
  14 |     test('Verify successful login', async ({ page }) => {
  15 |         await page.goto('https://www.saucedemo.com/');
  16 | 
  17 |         await page.locator('[data-test="username"]')
  18 |             .fill('standard_user');
  19 | 
  20 |         await page.locator('[data-test="password"]')
  21 |             .fill('secret_sauce');
  22 | 
  23 |         await page.locator('[data-test="login-button"]').click();
  24 | 
  25 |         await expect(page).toHaveURL(/inventory/);
  26 | 
  27 |         await expect(page.locator('.title'))
  28 |             .toHaveText('Products');
  29 |     });
  30 | 
  31 |     // TEST CASE 3: Invalid login - PASS
  32 |     test('Verify invalid login', async ({ page }) => {
  33 |         await page.goto('https://www.saucedemo.com/');
  34 | 
  35 |         await page.locator('[data-test="username"]')
  36 |             .fill('wrong_user');
  37 | 
  38 |         await page.locator('[data-test="password"]')
  39 |             .fill('wrong_password');
  40 | 
  41 |         await page.locator('[data-test="login-button"]').click();
  42 | 
  43 |         await expect(page.locator('[data-test="error"]'))
  44 |             .toBeVisible();
  45 |     });
  46 | 
  47 |     // TEST CASE 4: Empty login - PASS
  48 |     test('Verify empty login', async ({ page }) => {
  49 |         await page.goto('https://www.saucedemo.com/');
  50 | 
  51 |         await page.locator('[data-test="login-button"]').click();
  52 | 
  53 |         await expect(page.locator('[data-test="error"]'))
  54 |             .toBeVisible();
  55 |     });
  56 | 
  57 |     // TEST CASE 5: Incorrect page title - INTENTIONAL FAILURE
  58 |     test('Verify incorrect login page title', async ({ page }) => {
  59 |         await page.goto('https://www.saucedemo.com/');
  60 | 
  61 |         // Actual title is Swag Labs, so this assertion will fail
> 62 |         await expect(page).toHaveTitle('Wrong Application Title');
     |                            ^ Error: expect(page).toHaveTitle(expected) failed
  63 |     });
  64 | 
  65 |     // TEST CASE 6: Incorrect error message - INTENTIONAL FAILURE
  66 |     test('Verify incorrect login error message', async ({ page }) => {
  67 |         await page.goto('https://www.saucedemo.com/');
  68 | 
  69 |         await page.locator('[data-test="username"]')
  70 |             .fill('wrong_user');
  71 | 
  72 |         await page.locator('[data-test="password"]')
  73 |             .fill('wrong_password');
  74 | 
  75 |         await page.locator('[data-test="login-button"]').click();
  76 | 
  77 |         // Intentionally incorrect expected error message
  78 |         await expect(page.locator('[data-test="error"]'))
  79 |             .toHaveText('Invalid username or password');
  80 |     });
  81 | 
  82 | });
```