import {Given, When, Then} from '@cucumber/cucumber';
import {expect} from "@playwright/test";
import {page} from "../browser-setup";

Given('the user is on the login page', async (): Promise<void> => {
    await page.goto("https://binaryville.com/account/");
})

When('the user enters valid and valid email and password', async (): Promise<void> => {
    await page.getByRole("textbox", {name: "Email"}).fill("test@example.com");
    await page.getByRole("textbox", {name: "Password"}).fill("pass123");
})

Then('the user should see their email and password in the URL', async (): Promise<void> => {
    await page.getByRole("button", {name: "Sign In"}).click();
    await expect(page).toHaveURL(/test%40example.com/);
    await expect(page).toHaveURL(/pass123/);
})
