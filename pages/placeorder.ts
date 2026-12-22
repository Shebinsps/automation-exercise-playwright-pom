import { Locator, Page, expect } from "@playwright/test";

export default class PlaceOrderPage{
    private readonly _page;
    private readonly enterTextAreaMessage: Locator;
    private readonly clickPlaceOrder: Locator;
    private readonly enterName: Locator;
    private readonly enterCardNumber: Locator;
    private readonly enterCVC: Locator;
    private readonly enterExpirationMonth: Locator;
    private readonly enterExpirationYear: Locator;
    private readonly clickPayAndConfirmOrder: Locator;
    private readonly verifyOrderPlaced: Locator;
    private readonly clickDownloadInvoice: Locator;
    private readonly clickContinueButton: Locator;

    constructor(page: Page){
        this._page = page;
        this.enterTextAreaMessage = page.locator("textarea[name='message']");
        this.clickPlaceOrder = page.locator("a[href='/payment']");
        this.enterName = page.locator("input[data-qa='name-on-card']");
        this.enterCardNumber = page.locator("input[data-qa='card-number']");
        this.enterCVC = page.locator("input[data-qa='cvc']");
        this.enterExpirationMonth = page.locator("input[data-qa='expiry-month']");
        this.enterExpirationYear = page.locator("//input[@data-qa='expiry-year']");
        this.clickPayAndConfirmOrder = page.locator("button[data-qa='pay-button']");
        this.verifyOrderPlaced = page.getByText("Congratulations! Your order has been confirmed!", {exact: true});
        this.clickDownloadInvoice = page.getByText("Download Invoice", {exact: true});
        this.clickContinueButton = page.locator("a[data-qa='continue-button']");
    }

    async enterMessage(message: string){
        await this.enterTextAreaMessage.fill(message);
    }
    async clickPlaceOrderButton(){
        await this.clickPlaceOrder.click();
    }
    async enterPaymentDetails(name: string, cardNumber: string, cvc: string, expiryMonth: string, expiryYear: string){
        await this.enterName.fill(name);
        await this.enterCardNumber.fill(cardNumber);
        await this.enterCVC.fill(cvc);
        await this.enterExpirationMonth.fill(expiryMonth);
        await this.enterExpirationYear.fill(expiryYear);
    }       
    async clickPayAndConfirmOrderButton(){
        await this.clickPayAndConfirmOrder.click();
    }           
    async verifyOrderPlacedSuccessfully(){
        await expect(this.verifyOrderPlaced).toHaveText("Congratulations! Your order has been confirmed!");
        await expect(this._page).toHaveURL("https://automationexercise.com/payment_done/9723");
    }
    async clickDownloadInvoiceButton(){
        const downloadPromise = this._page.waitForEvent('download');
        await this.clickDownloadInvoice.click();
        const download = await downloadPromise;
        expect(download.suggestedFilename()).toBe('invoice.txt');
    }   
    async clickContinueButtonFunctionality(){
        await this.clickContinueButton.click();
    }           

}