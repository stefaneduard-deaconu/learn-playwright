import {expect, test as base} from '@playwright/test';

const test = base.extend({
    // Define a custom fixture
    // first argument are other fixtures we many need
    testData: async ({}, use) => {
        // Setup code for the fixture
        const data = {email: 'test@example.com', password: 'pass123'};
        await use(data); // <--- pass in data to the test
        // Teardown code for the fixture (if needed)
    },
    authenticatedUser: [async ({page, testData}, use) => {
        // Use the testData fixture to log in
        await page.goto('https://binaryville.com/account');

        const emailInput = page.getByRole('textbox', {name: 'Email'});
        const passwordInput = page.getByRole('textbox', {name: 'Password'});

        await emailInput.fill(testData.email);
        await passwordInput.fill(testData.password);

        const signInButton = page.getByRole('button', {name: 'Sign in'});
        await signInButton.click();

        // Pass the authenticated page to the test
        await use(page);

        // Optionally, log out or clean up after the test
    }, {auto: true}], // TODO <--- this makes the fixture run automatically for each test
})

// You add fixture as a simple function parameter
test('Should log in with test data', async ({page, testData}) => {
    const url = page.url();

    // Just an example assertion
    console.log(url);
});