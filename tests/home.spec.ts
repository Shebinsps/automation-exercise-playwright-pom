import playwright, {test} from "@playwright/test"
import HomePage from "../pages/homepage"

let homePage: HomePage;

test.beforeEach(async({page})=>{
   
    homePage = new HomePage(page);
    await page.goto('/');    

    await page.waitForLoadState('domcontentloaded');
    await page.waitForLoadState('load');
    await page.waitForLoadState('networkidle');
})

test("AE-001: Verify Homepage", async({page}, testInfo)=>{
    await homePage.verifyApplicationURL();
    await homePage.verifySignUpLink();
    await homePage.verifyProductLink();
   
    await page.screenshot({path: testInfo.outputPath ('Homepage.png'), fullPage: true});
})