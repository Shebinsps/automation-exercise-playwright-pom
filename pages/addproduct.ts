import { Locator, Page } from "@playwright/test";

export default class AddProductOne{

    private readonly _page;
    private readonly productsLink: Locator;
    private readonly productCategory: Locator;
    private readonly productSubCategory: Locator;
    private readonly productName: Locator;
    private readonly productPrice: Locator;
    private readonly clickAddToCartButton: Locator;
    private readonly clickContinueShoppingBButton: Locator;
    private readonly clickCartLink: Locator;

    constructor(page: Page){
        this._page = page;
        this.productsLink = page.getByRole('link', {name: ' Products'});
        this.productCategory = page.locator("//a[@href='#Men']");
        this.productSubCategory = page.locator("//a[@href='/category_products/3']");
        this.productName = page.locator(".productinfo p").filter({hasText: 'GRAPHIC DESIGN MEN T SHIRT - BLUE'});
        this.productPrice = page.locator(".productinfo h2").filter({hasText: 'Rs. 1389'});
        this.clickAddToCartButton = page.locator(".productinfo a[data-product-id='43']");
        this.clickContinueShoppingBButton = page.getByRole('button', {name: 'Continue Shopping'});
        this.clickCartLink = page.locator("#header a[href='/view_cart']");
    }
    
    async clickProducts(){
        await this.productsLink.click();
    }

    async clickProductCategoryMen(){
        await this.productCategory.click();
    }

    async clickProductSubCategoryTshirts(){
        await this.productSubCategory.click();
    }

    async clickProductName(){
        await this.productName.waitFor({state: 'visible', timeout: 40000});
        await this.productName.click();
        await this.productPrice.waitFor({state: 'visible', timeout: 40000});
        await this.clickAddToCartButton.click();
    }
    async clickContinueShoppingAndCart(){
        await this.clickContinueShoppingBButton.click();
    }

    async clickCart(){
        await this.clickCartLink.click();
    }

}