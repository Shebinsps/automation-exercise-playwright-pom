import { Page, Locator, expect } from "@playwright/test";

export default class CheckoutPage{
    private readonly _page;
    private readonly clickProceedToCheckout: Locator;
    private readonly verifyDeliveryAddress: Locator;
    private readonly verifydeliveryaddress1: Locator;
    private readonly verifydeliveryaddress2: Locator;
    private readonly verifydeliveryaddress3: Locator;
    private readonly verifydeliverycity: Locator;   
    private readonly verifydeliverycountry: Locator;
    private readonly verifydeliveryphone: Locator;

    private readonly verifyBillingAddress: Locator;
    private readonly verifybillingaddress1: Locator;
    private readonly verifybillingaddress2: Locator;
    private readonly verifybillingaddress3: Locator;
    private readonly verifybillingcity: Locator;
    private readonly verifybillingcountry: Locator;
    private readonly verifybillingphone: Locator;
    private readonly verifyProductName: Locator;
    private readonly verifyProductQuantity: Locator;
    private readonly verifyProductPrice: Locator;
    private readonly verifyTotalPrice: Locator;

    constructor(page: Page){
        this._page = page;
        this.clickProceedToCheckout = page.locator("//a[@class='btn btn-default check_out']");

        this.verifyDeliveryAddress = page.locator("#address_delivery li.address_firstname.address_lastname").filter({hasText: 'Mrs. Sarah Sam'});
        this.verifydeliveryaddress1 = page.locator("#address_delivery li.address_address1.address_address2").filter({hasText: 'ABC Private limited'});
        this.verifydeliveryaddress2 = page.locator("#address_delivery li.address_address1.address_address2").filter({hasText: '2nd Avenue'});
        this.verifydeliveryaddress3 = page.locator("#address_delivery li.address_address1.address_address2").filter({hasText: '5th Street'});
        this.verifydeliverycity = page.locator("#address_delivery li.address_city.address_state_name.address_postcode").filter({hasText: 'Texas Texas JY656'});
        this.verifydeliverycountry = page.locator("#address_delivery .address_country_name").filter({hasText: 'United States'});
        this.verifydeliveryphone = page.locator("#address_delivery .address_phone").filter({hasText: '7498938443'});

        this.verifyBillingAddress = page.locator("#address_invoice li.address_firstname.address_lastname").filter({hasText: 'Mrs. Sarah Sam'});
        this.verifybillingaddress1 = page.locator("#address_invoice li.address_address1.address_address2").filter({hasText: 'ABC Private limited'});
        this.verifybillingaddress2 = page.locator("#address_invoice li.address_address1.address_address2").filter({hasText: '2nd Avenue'});
        this.verifybillingaddress3 = page.locator("#address_invoice li.address_address1.address_address2").filter({hasText: '5th Street'});
        this.verifybillingcity = page.locator("#address_invoice li.address_city.address_state_name.address_postcode").filter({hasText: 'Texas Texas JY656'});
        this.verifybillingcountry = page.locator("#address_invoice .address_country_name").filter({hasText: 'United States'});
        this.verifybillingphone = page.locator("#address_invoice .address_phone").filter({hasText: '7498938443'});

        this.verifyProductName = page.locator(".cart_description a").filter({hasText: 'GRAPHIC DESIGN MEN T SHIRT - BLUE'});
        this.verifyProductQuantity = page.locator(".cart_quantity button");
        this.verifyProductPrice = page.locator(".cart_price p").filter({hasText: 'Rs. 1389'});
        this.verifyTotalPrice = page.locator(".cart_total .cart_total_price").filter({hasText: 'Rs. 9723'});
    }

    async proceedToCheckoutFunctionality(){
        await this.clickProceedToCheckout.click();
    }
    async checkoutDeliveryVerification(){
        await expect(this.verifyDeliveryAddress).toHaveText("Mrs. Sarah Sam");
        await expect(this.verifydeliveryaddress1).toHaveText("ABC Private limited");
        await expect(this.verifydeliveryaddress2).toHaveText("2nd Avenue");
        await expect(this.verifydeliveryaddress3).toHaveText("5th Street");
        await expect(this.verifydeliverycity).toHaveText("Texas Texas JY656");
        await expect(this.verifydeliverycountry).toHaveText("United States");
        await expect(this.verifydeliveryphone).toHaveText("7498938443");
    }
    async checkoutBillingVerification(){
        await expect(this.verifyBillingAddress).toHaveText("Mrs. Sarah Sam");
        await expect(this.verifybillingaddress1).toHaveText("ABC Private limited");
        await expect(this.verifybillingaddress2).toHaveText("2nd Avenue");
        await expect(this.verifybillingaddress3).toHaveText("5th Street");
        await expect(this.verifybillingcity).toHaveText("Texas Texas JY656");
        await expect(this.verifybillingcountry).toHaveText("United States");
        await expect(this.verifybillingphone).toHaveText("7498938443");
    }
    async checkoutProductVerification(quantity: string){
        await expect(this.verifyProductName).toHaveText("GRAPHIC DESIGN MEN T SHIRT - BLUE");
        await expect(this.verifyProductQuantity).toHaveText(quantity);
        await expect(this.verifyProductPrice).toHaveText("Rs. 1389");
        await expect(this.verifyTotalPrice).toHaveText("Rs. 9723");
    }
}