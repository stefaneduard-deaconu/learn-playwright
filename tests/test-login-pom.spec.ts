import {test} from "../page-objects/fixtures";
import {expect} from "@playwright/test";

test ('Should login using POM', async ({page, loginPage}) => {
    await page.goto('https://binaryville.com/account/');

    await loginPage.signIn('test@example.com', 'pass123')

    // get url without %20
    const url = decodeURIComponent(page.url())
    // console.log(url)
    expect (url).toContain('test@example.com')
})