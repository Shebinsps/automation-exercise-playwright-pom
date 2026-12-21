import { Locator, Page, expect } from "@playwright/test";

export default class VerifyProducts{

    private readonly _page;
    private readonly clickViewproduct: Locator;
    private readonly quantityInput: Locator;
    private readonly clickAddToCartButton: Locator;
    private readonly verifyProductName: Locator;
    private readonly verifyProductQuantity: Locator;
    private readonly verifyProductPrice: Locator;
    private readonly verifyTotalPrice: Locator;

    constructor(page: Page){
        this._page = page;
        this.clickViewproduct = page.locator("//a[@href='/product_details/43']");
        this.quantityInput = page.locator("#quantity");
        this.clickAddToCartButton = page.locator("//button[@class='btn btn-default cart']");
        this.verifyProductName = page.locator(".cart_description a").filter({hasText: 'GRAPHIC DESIGN MEN T SHIRT - BLUE'});
        this.verifyProductQuantity = page.locator(".cart_quantity button");
        this.verifyProductPrice = page.locator(".cart_price p").filter({hasText: 'Rs. 1389'});
        this.verifyTotalPrice = page.locator(".cart_total .cart_total_price").filter({hasText: 'Rs. 9723'});
    }

    async viewProductFunctionality(){
        await this.clickViewproduct.click();
    }

    async selectQuantity(quantity: string){
        await this.quantityInput.fill(quantity);
    }

    async addToCartFunctionality(){
        await this.clickAddToCartButton.click();
    }   

    async cartVerification(quantity: string){
        await expect(this.verifyProductName).toHaveText("GRAPHIC DESIGN MEN T SHIRT - BLUE");
        await expect(this.verifyProductQuantity).toHaveText(quantity);
        await expect(this.verifyProductPrice).toHaveText("Rs. 1389");
        await expect(this.verifyTotalPrice).toHaveText("Rs. 9723");
    }

}