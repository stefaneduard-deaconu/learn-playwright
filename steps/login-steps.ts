import {Given, When, Then} from '@cucumber/cucumber';
import {expect} from "@playwright/test";
import {page} from "../browser-setup";

import {LoginPage} from "../page-objects/login-page.pom";

let loginPage: LoginPage

Given('the user is on the login page', async (): Promise<void> => {
    loginPage = new LoginPage(page);
    await loginPage.goto("https://binaryville.com/account/");
})

When('the user enters valid and valid email and password', async (): Promise<void> => {
    await loginPage.emailLocator.fill("test@example.com");
    await loginPage.passwordLocator.fill("pass123");
})

Then('the user should see their email and password in the URL', async (): Promise<void> => {
    await loginPage.signIn('test@example.com', 'pass123');
    await expect(page).toHaveURL(/test%40example.com/);
    await expect(page).toHaveURL(/pass123/);
})
