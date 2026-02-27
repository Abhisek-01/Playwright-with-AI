class WaitHelpers {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
    }

    /**
     * Wait for an element to be visible
     * @param {string} selector 
     * @param {number} timeout 
     */
    async waitForElementVisible(selector, timeout = 5000) {
        await this.page.waitForSelector(selector, { state: 'visible', timeout });
    }

    /**
     * Wait for an element to be hidden
     * @param {string} selector 
     * @param {number} timeout 
     */
    async waitForElementHidden(selector, timeout = 5000) {
        await this.page.waitForSelector(selector, { state: 'hidden', timeout });
    }

    /**
     * Wait for network idle
     */
    async waitForNetworkIdle() {
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = { WaitHelpers };
