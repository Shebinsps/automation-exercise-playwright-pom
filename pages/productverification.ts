import { Locator, Page } from "@playwright/test";

export default class ProductVerificationPage{
    private readonly _page;
    private readonly productName: Locator;
    private readonly productCategory: Locator;
    private readonly productPrice: Locator;
    private readonly productAvailability: Locator;
    private readonly productCondition: Locator;
    private readonly productBrand: Locator;     

    constructor(page: Page){
        this._page = page;  
        this.productName = page.locator("h2:has-text('GRAPHIC DESIGN MEN ')");
        this.productCategory = page.locator("p:has-text('Category: Men > Tshirts')");
        this.productPrice = page.locator(".product-information span").filter({ hasText: /^Rs\. 1389$/ });
        this.productAvailability = page.locator("p:has-text('Availability: In Stock')");
        this.productCondition = page.locator("p:has-text('Condition: New')");
        this.productBrand = page.locator("p:has-text('Brand: Mast & Harbour')");
    }

    async verifyProductDetails(){
        await this.productName.waitFor({ state: 'visible' });
        await this.productCategory.waitFor({ state: 'visible' });   
        await this.productPrice.waitFor({ state: 'visible', timeout: 5000 });
        await this.productAvailability.waitFor({ state: 'visible' });
        await this.productCondition.waitFor({ state: 'visible' });
        await this.productBrand.waitFor({ state: 'visible' });
    }
}