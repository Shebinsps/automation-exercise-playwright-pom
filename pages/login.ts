import { Locator, Page } from "@playwright/test";
import HomePage from "./homepage";

export default class Login{
    private readonly homePage: HomePage;
    private readonly loginEmailAddress: Locator;
    private readonly loginPassword: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page){
        this.homePage = new HomePage(page);
        this.loginEmailAddress = page.locator("//input[@placeholder='Email Address']").nth(0);
        this.loginPassword = page.getByPlaceholder("Password");
        this.loginButton = page.getByRole('button', {name: 'Login'});
    }
    async loginFunctionality(email: string, password: string){
        await this.homePage.clickSignUpLink();  
        await this.loginEmailAddress.waitFor({state: 'visible', timeout: 40000});
        await this.loginEmailAddress.fill(email);
        await this.loginPassword.fill(password);
        await this.loginButton.click()
    }
}