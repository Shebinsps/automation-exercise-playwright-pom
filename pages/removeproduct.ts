import { Locator, Page, expect } from "@playwright/test";

export default class RemoveProduct{
    private readonly _page;
    private readonly clickRemoveIcon: Locator;
    private readonly verifyCartEmpty: Locator;

    constructor(page: Page){
        this._page = page;
        this.clickRemoveIcon = page.locator(".cart_quantity_delete");
        this.verifyCartEmpty = page.locator(".cart_info p").filter({hasText: 'Cart is empty!'});
    }

    async removeProductFunctionality(){
        await this.clickRemoveIcon.click();
    }

    async cartEmptyVerification(){
        await expect(this.verifyCartEmpty).toHaveText("Cart is empty! Click here to buy products.Read Economics");
    }

}