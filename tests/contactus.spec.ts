import playwright, {test} from "@playwright/test"
import ContactUs from "../pages/contactus"
import contactus from "../testdata/contactus.json"

let contactUs: ContactUs;

test("Contact Us", async({page})=>{
    contactUs = new ContactUs(page);
    await page.goto('/');
    
    const{name, email, subject, message} = contactus[0];
    await contactUs.submitContactUsForm(name, email, subject, message);
})