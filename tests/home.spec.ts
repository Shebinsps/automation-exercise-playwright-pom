import playwright, {test} from "@playwright/test"
import HomePage from "../pages/homepage"
import UserLogin from "../pages/userregistration"
import UserCredentials from "../testdata/usercredentials.json"

let homePage: HomePage;
let userLogin: UserLogin;

test.describe('Automation Exercise', ()=>{
    
test.beforeEach(async({page})=>{
   
    homePage = new HomePage(page);
    userLogin = new UserLogin(page);
    
    await page.goto('/');    
})

test("AE-001: Verify Homepage", async({page}, testInfo)=>{
    await homePage.verifyApplicationURL();
    await homePage.verifySignUpLink();
    await homePage.verifyProductLink();
   
    await page.screenshot({path: testInfo.outputPath ('Homepage.png'), fullPage: true});
})

test("AE-002: User Login", async({page}, testInfo)=>{
    await homePage.clickSignUpLink();
    await userLogin.createName(UserCredentials.name);
    await userLogin.createEmail(UserCredentials.email);
    await userLogin.clickSignup();

    const {password, firstname, lastname, company, address, address2, state, city, zipcode, mobile} = UserCredentials;
    await userLogin.createUserInformation(password, firstname, lastname, company, address, address2, state, city, zipcode, mobile);
      
    await page.screenshot({path: testInfo.outputPath ('LoginPage.png'), fullPage: true});
})
})

