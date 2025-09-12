import {Browser, chromium, Page} from "@playwright/test";
import {After, Before} from "@cucumber/cucumber";

let page: Page;
let browser: Browser;

Before(async (): Promise<void> => {
    browser = await chromium.launch({headless: false});
    const context = await browser.newContext();
    page = await context.newPage();
})

After(async (): Promise<void> => {
    await browser.close();
})

export {page}