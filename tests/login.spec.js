// @ts-check
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Login Tests', () => {

    test('should login successfully with valid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);

        // Navigate to application
        await loginPage.goto();

        // Read credentials from env
        const username = process.env.TEST_USERNAME || '';
        const password = process.env.TEST_PASSWORD || '';

        // Perform login
        await loginPage.login(username, password);

        // Verify successful login (e.g., checking URL or an element on the inventory page)
        await expect(page).toHaveURL(/.*inventory.html/);
    });

    test('should show error with invalid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();

        await loginPage.login('invalid_user', 'wrong_password');

        // Verify error message
        const errorMessage = await loginPage.getErrorMessage();
        expect(errorMessage).toContain('Epic sadface');
    });

});
