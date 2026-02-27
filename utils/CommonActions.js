class CommonActions {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
    }

    /**
     * Click an element
     * @param {import('@playwright/test').Locator} locator 
     */
    async clickElement(locator) {
        await locator.waitFor({ state: 'visible' });
        await locator.click();
    }

    /**
     * Fill text in an input field
     * @param {import('@playwright/test').Locator} locator 
     * @param {string} text 
     */
    async fillText(locator, text) {
        await locator.waitFor({ state: 'visible' });
        await locator.fill(text);
    }

    /**
     * Get text content of an element
     * @param {import('@playwright/test').Locator} locator 
     * @returns {Promise<string>}
     */
    async getText(locator) {
        await locator.waitFor({ state: 'visible' });
        return (await locator.textContent())?.trim() || '';
    }
}

module.exports = { CommonActions };
