import {expect, test} from '@playwright/test';

// You add fixture as a simple function parameter
test('Sign in button is visible', async ({page}) => {
    await page.goto('https://binaryville.com/account');
    const signInButton = page.getByRole('button', {name: 'Sign in'});
    await expect(signInButton).toBeVisible();
});