const { chromium } = require('playwright');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    const urls = [
        'https://v1.training-support.net/selenium/iframes',
        'https://v1.training-support.net/selenium/nested-iframes',
        'https://v1.training-support.net/selenium/dynamic-controls',
        'https://v1.training-support.net/selenium/dynamic-attributes'
    ];

    for (const url of urls) {
        await page.goto(url);
        await page.waitForLoadState('networkidle');
        const content = await page.content();
        console.log(`\n\n--- CONTENT FOR ${url} ---`);
        // Just print form, iframe, button elements to keep it short
        const extracted = await page.evaluate(() => {
            return {
                iframes: Array.from(document.querySelectorAll('iframe')).map(i => i.outerHTML).join('\n'),
                buttons: Array.from(document.querySelectorAll('button')).map(b => b.outerHTML).join('\n'),
                inputs: Array.from(document.querySelectorAll('input')).map(i => i.outerHTML).join('\n')
            };
        });
        console.log("IFRAMES:", extracted.iframes);
        console.log("BUTTONS:", extracted.buttons);
        console.log("INPUTS:", extracted.inputs);
    }

    await browser.close();
})();
