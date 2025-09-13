import {test, expect} from "@playwright/test";
import loginData from "../data/login-data.json"

// Data driven test using loginData
for (const data of loginData) {
    test(`User can login with Email ${data.email} valid credentials`, async ({page}) => {

        await page.goto('https://binaryville.com/account/');

        await page.getByRole('textbox', {name: 'Email'}).fill(data.email);
        await page.getByRole('textbox', {name: 'Password'}).fill(data.password);
        await page.getByRole('button', {name: 'Sign in'}).click();

        // get url without %20
        const url = decodeURIComponent(page.url())
        // console.log(url)
        expect(url).toContain(data.email);
    })
}