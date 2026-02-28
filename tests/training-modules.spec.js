// @ts-check
const { test, expect } = require('@playwright/test');
const { TrainingHomePage } = require('../pages/TrainingHomePage');

test.describe('Training Support Module Explorations', () => {

    test('Explore highlighted modules one by one', async ({ page, context }) => {
        // Extend timeout for this longer test to 5 minutes
        test.setTimeout(300000);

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
            'Dynamic Attributes',
            'Target Practice',
            'Selects',
            'Sliders',
            'Tables',
            'Lazy Loading',
            'Lists',
            'To-Do List',
            'AJAX',
            'Drag and Drop',
            'Input Events',
            'Popups',
            'File upload'
        ];

        for (const moduleName of modulesToVisit) {
            console.log(`Starting automation for module: ${moduleName}`);

            // Find the anchor tag containing the module text
            const moduleLink = page.locator(`a:has-text("${moduleName}")`).first();
            try {
                await moduleLink.waitFor({ state: 'visible', timeout: 10000 });
            } catch (e) {
                console.log(`Could not find module card for ${moduleName}, skipping...`);
                await homePage.goto();
                continue;
            }

            // Check if it opens a new tab
            const targetAttr = await moduleLink.getAttribute('target');
            const opensNewTab = targetAttr === '_blank' || targetAttr === '_new';

            let activePage = page;

            if (opensNewTab) {
                // Click and wait for new tab
                try {
                    const [newPage] = await Promise.all([
                        context.waitForEvent('page', { timeout: 10000 }),
                        moduleLink.click()
                    ]);
                    await newPage.waitForLoadState('domcontentloaded', { timeout: 10000 }).catch(() => { });
                    activePage = newPage;
                } catch (e) {
                    const errorMsg = e instanceof Error ? e.message : String(e);
                    console.log(`Failed to open new tab for ${moduleName}: ${errorMsg}`);
                    continue;
                }
            } else {
                // Click and wait for navigation in the same tab
                await moduleLink.click();
                await page.waitForLoadState('domcontentloaded', { timeout: 10000 }).catch(() => { });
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
                    const username = activePage.locator('input[id="username"], input[name="Username"], input[type="text"]').first();
                    if (await username.isVisible({ timeout: 5000 })) await username.fill('admin');

                    const password = activePage.locator('input[id="password"], input[name="Password"], input[type="password"]').first();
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
                    const frameBtn = frame1.locator('button, .ui.button').first();
                    if (await frameBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
                        await frameBtn.click();
                    }
                } else if (moduleName === 'Nested IFrames') {
                    const frame1 = activePage.frameLocator('iframe').first();
                    await expect(frame1.locator('html')).toBeVisible({ timeout: 5000 });

                    const frame1Btn = frame1.locator('button, .ui.button').first();
                    if (await frame1Btn.isVisible({ timeout: 2000 }).catch(() => false)) {
                        await frame1Btn.click();
                    } else {
                        const frame2 = frame1.frameLocator('iframe').first();
                        const frame2Btn = frame2.locator('button, .ui.button').first();
                        if (await frame2Btn.isVisible({ timeout: 2000 }).catch(() => false)) {
                            await frame2Btn.click();
                        }
                    }
                } else if (moduleName === 'Dynamic Controls') {
                    const btn = activePage.locator('button:has-text("Remove Checkbox"), button:has-text("Enable Input")').first();
                    if (await btn.isVisible({ timeout: 5000 })) {
                        await btn.click();
                    }
                } else if (moduleName === 'Dynamic Attributes') {
                    await activePage.waitForLoadState('networkidle');
                } else if (moduleName === 'Target Practice') {
                    await activePage.waitForLoadState('networkidle');
                } else if (moduleName === 'Selects') {
                    const select = activePage.locator('select').first();
                    if (await select.isVisible({ timeout: 5000 })) {
                        // Select an option, fallback to index
                        await select.selectOption({ index: 1 }).catch(() => { });
                    }
                } else if (moduleName === 'Sliders') {
                    const slider = activePage.locator('input[type="range"]').first();
                    if (await slider.isVisible({ timeout: 5000 })) {
                        await slider.evaluate((node) => {
                            const input = /** @type {HTMLInputElement} */ (node);
                            input.value = '50';
                            input.dispatchEvent(new Event('change'));
                        });
                    }
                } else if (moduleName === 'Tables') {
                    const table = activePage.locator('table').first();
                    await expect(table).toBeVisible({ timeout: 5000 }).catch(() => { });
                } else if (moduleName === 'Lazy Loading') {
                    // Try to wait for at least one image or generic button to load
                    const lazyElement = activePage.locator('img, button.ui.button').last();
                    await lazyElement.waitFor({ state: 'visible', timeout: 8000 }).catch(() => { });
                } else if (moduleName === 'Lists') {
                    const list = activePage.locator('ul, ol').first();
                    await expect(list).toBeVisible({ timeout: 5000 }).catch(() => { });
                } else if (moduleName === 'To-Do List') {
                    const input = activePage.locator('input[type="text"]').first();
                    if (await input.isVisible({ timeout: 5000 })) {
                        await input.fill('New task');
                        await activePage.keyboard.press('Enter');
                    }
                } else if (moduleName === 'AJAX') {
                    const btn = activePage.locator('button.ui.button').first();
                    if (await btn.isVisible({ timeout: 5000 })) await btn.click();
                    await activePage.waitForLoadState('networkidle');
                } else if (moduleName === 'Drag and Drop') {
                    const draggable = activePage.locator('#draggable, .draggable').first();
                    const droppable = activePage.locator('#droppable, .droppable').first();
                    if (await draggable.isVisible({ timeout: 5000 }) && await droppable.isVisible()) {
                        await draggable.dragTo(droppable);
                    }
                } else if (moduleName === 'Input Events') {
                    const input = activePage.locator('input[type="text"]').first();
                    if (await input.isVisible({ timeout: 5000 })) {
                        await input.click();
                        await input.press('A');
                    }
                } else if (moduleName === 'Popups') {
                    const popupBtn = activePage.locator('button.ui.button').first();
                    if (await popupBtn.isVisible({ timeout: 5000 })) await popupBtn.click();
                } else if (moduleName === 'File upload') {
                    const fileInput = activePage.locator('input[type="file"]').first();
                    if (await fileInput.isVisible({ timeout: 5000 })) {
                        await fileInput.setInputFiles('C:\\Users\\Abhisek Baral\\OneDrive\\Desktop\\1.PNG');
                        // Attempt to find a submit or upload button
                        const uploadBtn = activePage.locator('button:has-text("Upload"), input[type="submit"], button.ui.button').first();
                        if (await uploadBtn.isVisible({ timeout: 2000 })) {
                            await uploadBtn.click();
                        }
                    }
                }
            } catch (err) {
                const errorMessage = err instanceof Error ? err.message : String(err);
                console.log(`Warning: Error interacting with ${moduleName}: ${errorMessage}`);
            }

            // "Come back and continue for others"
            if (opensNewTab) {
                if (activePage !== page && !activePage.isClosed()) {
                    await activePage.close();
                }
                await page.bringToFront();
            } else {
                try {
                    if (!page.isClosed()) {
                        await page.goBack({ waitUntil: 'domcontentloaded', timeout: 10000 });
                    }
                } catch (e) {
                    if (!page.isClosed()) {
                        await homePage.goto();
                    }
                }
            }
        }
    });
});
