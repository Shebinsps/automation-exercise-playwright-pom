import { expect, Locator, Page } from "@playwright/test";

export default class HomePage{

    private readonly clickAutomationExerciseLogo: Locator;
    private readonly SignUpLink: Locator;
    private readonly ProductsLink: Locator;
    public readonly _page;

    constructor(page: Page){
        this._page = page;
        this.clickAutomationExerciseLogo = page.getByAltText("Website for automation practice");
        this.SignUpLink = page.getByRole('link', {name:  'Signup / Login'});
        this.ProductsLink = page.getByRole('link', {name: ' Products'});
       
    }

    async verifyApplicationURL(){
        await expect(this._page).toHaveURL("https://automationexercise.com/");
    }
    async verifySignUpLink(){
        await expect(this.SignUpLink).toBeVisible(); 
    }
    async clickSignUpLink(){
        await this.SignUpLink.click();
        await this._page.goBack();
    }
    async verifyProductLink(){
        await expect(this.ProductsLink).toBeVisible();
    }
    async clickProductsLink(){
        await this.ProductsLink.click();
        await this._page.goBack();
    }
    async screenshotsHomepage(){
        await this._page.screenshot({path: 'D:/Shebin/Automation - Playwright/Automation Exercise E2E Framework/screenshots/Homepage/Homepage.png', fullPage: true});
    } 
}