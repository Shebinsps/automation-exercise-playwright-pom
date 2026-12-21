import { Locator, Page } from "@playwright/test";
import path from 'path'

export default class ContactUs{
    private readonly contactUslink: Locator;
    private readonly nameTextbox: Locator;
    private readonly emailTextbox: Locator;
    private readonly subjectTextarea: Locator;
    private readonly messageTextarea: Locator;
    private readonly uploadFiles: Locator;
    private readonly submitButton: Locator;

    constructor(page:Page){
        this.contactUslink = page.locator("//i[@class='fa fa-envelope']");
        this.nameTextbox = page.locator("//input[@placeholder='Name']");
        this.emailTextbox = page.locator("//input[@placeholder='Email']");
        this.subjectTextarea = page.locator("//input[@placeholder='Subject']");
        this.messageTextarea = page.locator("//textarea[@placeholder='Your Message Here']");
        this.uploadFiles = page.locator("//input[@name='upload_file']");
        this.submitButton = page.locator("//input[@name='submit']");
    }
    async submitContactUsForm(name: string, email: string, subject: string, message: string){
        await this.contactUslink.click();
        await this.nameTextbox.fill(name);
        await this.emailTextbox.fill(email);
        await this.subjectTextarea.fill(subject);
        await this.messageTextarea.fill(message)
        
        const filepath = path.resolve(process.cwd(), 'testdata', 'Civil Notice Standard.pdf');
        await this.uploadFiles.setInputFiles(filepath);
        await this.submitButton.click();

    }

}