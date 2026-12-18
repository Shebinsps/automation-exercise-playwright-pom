import { expect, Locator, Page } from "@playwright/test";

export default class Logout{
    private readonly logoutLink: Locator;
    private readonly _page;

    constructor(page: Page){
        this._page = page;
        this.logoutLink = page.getByRole('link', {name: ' Logout'});
    }

    async logoutFunctionality(){
        await this.logoutLink.waitFor({state: "visible", timeout: 15000});
        await this.logoutLink.click();
        await expect(this._page).toHaveURL("https://automationexercise.com/login");
    }

}