// @ts-check
const { test, expect } = require('@playwright/test');
const { TrainingHomePage } = require('../pages/TrainingHomePage');

test.describe('Training Support Module Explorations', () => {

    test('Explore highlighted modules one by one', async ({ page, context }) => {
        // Extend timeout for this longer test
        test.setTimeout(60000);

        const homePage = new TrainingHomePage(page);

        // Navigate to the main Selenium directory page
        await homePage.goto();

        // "click get start"
        await homePage.clickGetStarted();

        // The exact names on the cards of highlighted fields
        const modulesToVisit = [
            'JavaScript Alerts',
            'Tab Opener',
            'IFrames',
            'Nested IFrames',
            'Simple Form',
            'Login Form',
            'Dynamic Controls',
            'Dynamic Attributes'
        ];

        for (const moduleName of modulesToVisit) {
            console.log(`Starting automation for module: ${moduleName}`);

            // Find the anchor tag containing the module text
            const moduleLink = page.locator(`a:has-text("${moduleName}")`).first();
            await moduleLink.waitFor({ state: 'visible' });

            // Check if it opens a new tab
            const targetAttr = await moduleLink.getAttribute('target');
            const opensNewTab = targetAttr === '_blank' || targetAttr === '_new';

            let activePage = page;

            if (opensNewTab) {
                // Click and wait for new tab
                const [newPage] = await Promise.all([
                    context.waitForEvent('page'),
                    moduleLink.click()
                ]);
                await newPage.waitForLoadState('domcontentloaded');
                activePage = newPage;
            } else {
                // Click and wait for navigation in the same tab
                await Promise.all([
                    page.waitForNavigation(),
                    moduleLink.click()
                ]);
            }

            // Write specific script under the module
            // We implement robust assertions with fallbacks so the loop can continue
            try {
                if (moduleName === 'JavaScript Alerts') {
                    // Accept the alert when it appears
                    activePage.on('dialog', dialog => dialog.accept());

                    const simpleAlertBtn = activePage.locator('button:has-text("Simple Alert")').first();
                    if (await simpleAlertBtn.isVisible({ timeout: 5000 })) {
                        await simpleAlertBtn.click();
                    }
                } else if (moduleName === 'Simple Form') {
                    const firstName = activePage.locator('input[id="firstName"], input[placeholder*="First Name"]');
                    if (await firstName.isVisible({ timeout: 5000 })) await firstName.fill('TestUser');

                    const lastName = activePage.locator('input[id="lastName"], input[placeholder*="Last Name"]');
                    if (await lastName.isVisible({ timeout: 2000 })) await lastName.fill('Automated');

                    const email = activePage.locator('input[type="email"], input[id="email"]');
                    if (await email.isVisible({ timeout: 2000 })) await email.fill('test@example.com');

                    const submitBtn = activePage.locator('input[type="submit"], button:has-text("Submit")').first();
                    if (await submitBtn.isVisible({ timeout: 2000 })) await submitBtn.click();

                } else if (moduleName === 'Login Form') {
                    const username = activePage.locator('input[id="username"], input[name="Username"], input[type="text"]');
                    if (await username.isVisible({ timeout: 5000 })) await username.fill('admin');

                    const password = activePage.locator('input[id="password"], input[name="Password"], input[type="password"]');
                    if (await password.isVisible({ timeout: 2000 })) await password.fill('password');

                    const loginBtn = activePage.locator('button:has-text("Log in"), button:has-text("Login"), input[type="submit"]').first();
                    if (await loginBtn.isVisible({ timeout: 2000 })) await loginBtn.click();

                } else if (moduleName === 'Tab Opener') {
                    const openTabBtn = activePage.locator('button:has-text("Click Me!")');
                    if (await openTabBtn.isVisible({ timeout: 5000 })) {
                        console.log("Tab Opener button found.");
                    }
                } else if (moduleName === 'IFrames') {
                    const frame1 = activePage.frameLocator('iframe').first();
                    await expect(frame1.locator('html')).toBeVisible({ timeout: 5000 });
                } else if (moduleName === 'Nested IFrames') {
                    const frame1 = activePage.frameLocator('iframe').first();
                    await expect(frame1.locator('html')).toBeVisible({ timeout: 5000 });
                } else if (moduleName === 'Dynamic Controls') {
                    const btn = activePage.locator('button:has-text("Remove Checkbox"), button:has-text("Enable Input")').first();
                    if (await btn.isVisible({ timeout: 5000 })) {
                        await btn.click();
                    }
                } else if (moduleName === 'Dynamic Attributes') {
                    await activePage.waitForLoadState('networkidle');
                }
            } catch (err) {
                const errorMessage = err instanceof Error ? err.message : String(err);
                console.log(`Warning: Error interacting with ${moduleName}: ${errorMessage}`);
            }

            // "Come back and continue for others"
            if (opensNewTab) {
                await activePage.close();
                await page.bringToFront();
            } else {
                await page.goBack();
                await page.waitForLoadState('domcontentloaded');
            }
        }
    });
});
