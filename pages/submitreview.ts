import { expect, Locator, Page } from "@playwright/test";

export default class SubmitReview{
    private readonly enterName: Locator;
    private readonly enterEmail: Locator;
    private readonly enterReview: Locator;
    private readonly clickSubmitButton: Locator;
    private readonly successMessage: Locator;

    constructor(page: Page){
        this.enterName = page.locator("input[id='name']");
        this.enterEmail = page.locator("input[id='email']");
        this.enterReview = page.locator("textarea[id='review']");
        this.clickSubmitButton = page.locator("button[id='button-review']");
        this.successMessage = page.getByText("Thank you for your review.", { exact: true });
    }

    async submitReviewFunctionality(name: string, email: string, review: string){
        await this.enterName.fill(name);
        await this.enterEmail.fill(email);
        await this.enterReview.fill(review);
        await this.clickSubmitButton.click();
        await expect(this.successMessage).toHaveText("Thank you for your review.");
        
    }


}