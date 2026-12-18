import { Locator, Page, expect } from "@playwright/test";
import { log } from "node:console";
import { TIMEOUT } from "node:dns";

export default class UserLogin{
    public readonly _page;
    private readonly nameTextbox: Locator;
    private readonly emailTextbox: Locator;
    private readonly signupButton: Locator;

    private readonly titleRadioButton: Locator;
    private readonly usernameTextbox: Locator;
    private readonly useremailTextbox: Locator;
    private readonly passwordTextbox: Locator;
    private readonly dobDay: Locator;
    private readonly dobMonth: Locator;
    private readonly dobYear: Locator;
    private readonly newsletterCheckbox: Locator;
    private readonly offersCheckbox: Locator;
    private readonly firstNameTextbox: Locator;
    private readonly lastNameTextbox: Locator;
    private readonly companyTextbox: Locator;
    private readonly addressTextbox: Locator;
    private readonly address2Textbox: Locator;
    private readonly countryTextbox: Locator;
    private readonly stateTextbox: Locator;
    private readonly cityTextbox: Locator;
    private readonly zipcodeTextbox: Locator;
    private readonly mobileTextbox: Locator;
    private readonly createButton: Locator;
    private readonly continueButton: Locator;
    
    constructor(page:Page){
        this._page = page;
        this.nameTextbox = page.getByPlaceholder("Name");
        this.emailTextbox = page.locator("//input[@placeholder = 'Email Address']").nth(1);
        this.signupButton = page.getByRole('button', {name: 'Signup'});

        this.titleRadioButton = page.locator("//input[@id='id_gender2']");
        this.usernameTextbox = page.locator("//input[@id='name']");
        this.useremailTextbox = page.locator("//input[@id='email']");
        this.passwordTextbox = page.locator("//input[@id='password']");
        this.dobDay = page.locator("#days");
        this.dobMonth = page.locator("#months");
        this.dobYear = page.locator("#years");
        this.newsletterCheckbox = page.locator("#newsletter");
        this.offersCheckbox = page.locator("#optin");
        this.firstNameTextbox = page.locator("#first_name");
        this.lastNameTextbox = page.locator("#last_name");
        this.companyTextbox = page.locator("//input[@id='company']");
        this.addressTextbox = page.locator("#address1");
        this.address2Textbox = page.locator("#address2");
        this.countryTextbox = page.locator("#country");
        this.stateTextbox = page.locator("#state");
        this.cityTextbox = page.locator("#city");
        this.zipcodeTextbox = page.locator("#zipcode");
        this.mobileTextbox = page.locator("#mobile_number");
        this.createButton = page.getByRole('button', {name: 'Create Account'});
        this.continueButton = page.getByRole('link', {name: 'Continue'});
    }

    async createName(name: string){
        await expect (this.nameTextbox).toBeVisible();
        await expect (this.nameTextbox).toBeEditable();
        await expect (this.nameTextbox).toBeEnabled();
        await expect (this.nameTextbox).not.toBeHidden();
        
        await this.nameTextbox.fill(name);
    }

    async createEmail(email: string){
        await this.emailTextbox.waitFor({state: 'visible', timeout: 30000});
        await expect (this.emailTextbox).toBeVisible();
        await expect (this.emailTextbox).toBeEditable();
        await expect (this.emailTextbox).toBeEnabled();
        await expect (this.emailTextbox).not.toBeHidden();
        
        await this.emailTextbox.fill(email);
    }

    async clickSignupButton() {
        await expect (this.signupButton).toBeEnabled();
        await this.signupButton.click();
    }

    async createUserInformation(password: string, firstname: string, lastname: string, company: string, address1: string, address2: string, state: string, city: string, zipcode: string, mobile: string){
        console.log(this._page.url());
        await this.titleRadioButton.waitFor({state: 'visible', timeout: 10000});
        await this.titleRadioButton.click();
        // await expect(this.usernameTextbox).toHaveText("Sarah");
        const email = await this.useremailTextbox.inputValue();
        console.log(email);

        await this.passwordTextbox.fill(password);
        await this.dobDay.selectOption({value: '10'});
        await this.dobMonth.selectOption({label: 'December'});
        await this.dobYear.selectOption({label: '2000'});
        await this.newsletterCheckbox.check();
        await this.offersCheckbox.check();
        await this.firstNameTextbox.fill(firstname);
        await this.lastNameTextbox.fill(lastname);
        await this.companyTextbox.fill(company);
        await this.addressTextbox.fill(address1);
        await this.address2Textbox.fill(address2);
        await this.countryTextbox.selectOption({value: 'United States'});
        await this.stateTextbox.fill(state);
        await this.cityTextbox.fill(city);
        await this.zipcodeTextbox.fill(zipcode);
        await this.mobileTextbox.fill(mobile);
        await this.createButton.click({ noWaitAfter: true });
        await expect(this._page.getByText('Account Created!', { exact: true })).toBeVisible();

    }

    async accountContinue(){
        await this.continueButton.click();
    }
}