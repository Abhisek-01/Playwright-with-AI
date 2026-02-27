const { BasePage } = require('./BasePage');

class TrainingHomePage extends BasePage {
    constructor(page) {
        super(page);
        this.getStartedButton = page.getByText('Get Started!');
    }

    async goto() {
        await this.navigate('');
    }

    async clickGetStarted() {
        await this.actions.clickElement(this.getStartedButton);
    }

    async navigateToModule(moduleName) {
        // Find the card by its module name and click it.
        // It's usually an anchor wrapper around the text.
        const moduleCard = this.page.locator(`text=${moduleName}`).first();
        await this.actions.clickElement(moduleCard);
    }
}

module.exports = { TrainingHomePage };
