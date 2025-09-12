import {Locator, Page} from "@playwright/test";

export class LoginPage {
    public readonly page: Page;
    public readonly emailLocator: Locator;
    public readonly passwordLocator: Locator;
    public readonly signInButtonLocator: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailLocator = page.getByRole('textbox', {name: 'Email'});
        this.passwordLocator = page.getByRole('textbox', {name: 'Password'});
        this.signInButtonLocator = page.getByRole('button', {name: 'Sign in'});
    }

    async signIn(email: string, password: string) {
        await this.emailLocator.fill(email)
        await this.passwordLocator.fill(password)
        await this.signInButtonLocator.click()
    }

    async goto(url: string): Promise<void> {
        await this.page.goto(url)
    }
}