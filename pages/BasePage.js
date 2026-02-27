const { WaitHelpers } = require('../utils/WaitHelpers');
const { CommonActions } = require('../utils/CommonActions');

class BasePage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.waitHelpers = new WaitHelpers(page);
        this.actions = new CommonActions(page);
    }

    /**
     * Navigate to a specific path relative to baseURL
     * @param {string} path 
     */
    async navigate(path = '') {
        await this.page.goto(path);
        await this.page.waitForLoadState('domcontentloaded');
    }
}

module.exports = { BasePage };
