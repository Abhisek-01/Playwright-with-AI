const { BasePage } = require('./BasePage');

class LoginPage extends BasePage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        super(page);

        // Locators
        this.usernameInput = page.locator('[data-test="username"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    /**
     * Navigate to the login page (root url for saucedemo)
     */
    async goto() {
        await this.navigate('');
    }

    /**
     * Perform login action
     * @param {string} username 
     * @param {string} password 
     */
    async login(username, password) {
        await this.actions.fillText(this.usernameInput, username);
        await this.actions.fillText(this.passwordInput, password);
        await this.actions.clickElement(this.loginButton);
    }

    /**
     * Get the error message after failed login
     * @returns {Promise<string>}
     */
    async getErrorMessage() {
        return await this.actions.getText(this.errorMessage);
    }
}

module.exports = { LoginPage };
