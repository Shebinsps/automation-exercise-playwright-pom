import { Locator, Page, expect } from "@playwright/test";

export default class RemoveProduct{
    private readonly _page;
    private readonly clickRemoveIcon: Locator;
    private readonly verifyCartEmpty: Locator;
    private readonly verifyQuantity: Locator;

    constructor(page: Page){
        this._page = page;
        this.clickRemoveIcon = page.locator(".cart_quantity_delete");
        this.verifyCartEmpty = page.locator(".cart_info p").filter({hasText: 'Cart is empty!'});
        this.verifyQuantity = page.locator(".cart_quantity");
    }

    async removeProductFunctionality(){
        await this.clickRemoveIcon.click();
    }

    async clearCartIfNotEmpty(){
        while (await this.verifyQuantity.count() > 0) {
            const totalcount = await this.verifyQuantity.count();
            await this.clickRemoveIcon.first().click();
            await expect(this.verifyQuantity).toHaveCount(totalcount - 1);
        }
        await expect(this.verifyCartEmpty).toContainText("Cart is empty! Click here to buy products.");
    }

    async cartEmptyVerification(){
        await expect(this.verifyCartEmpty).toContainText("Cart is empty! Click here to buy products.");
    }

}