import { Locator, Page, expect } from "@playwright/test";
import path from "node:path";

export default class ProductSearch{
    private readonly _page;
    private readonly productsLink: Locator;
    private readonly searchProduct: Locator;
    private readonly searchButton: Locator;
    private readonly productName: Locator;

    constructor(page: Page){
        this._page = page;
        this.productsLink = page.getByRole('link', {name: ' Products'});
        this.searchProduct = page.getByPlaceholder("Search Product");
        this.searchButton = page.locator("//i[@class='fa fa-search']");
        this.productName = page.locator(".productinfo p").filter({hasText: 'Blue Top'});
    }

    async searchProductFunctionality(){
        await this.productsLink.click();
        await this.searchProduct.fill("Blue Top");
        await this.searchButton.click();
        await expect (this.productName).toHaveText("Blue Top");
        
    }
}