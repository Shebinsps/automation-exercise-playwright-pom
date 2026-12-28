import {test} from "@playwright/test"
import HomePage from "../pages/homepage"
import UserLogin from "../pages/userregistration"
import UserCredentials from "../testdata/usercredentials.json"
import Logout from "../pages/logout";
import Login from "../pages/login";
import ProductSearch from "../pages/product-search";
import AddProductOne from "../pages/addproduct";
import VerifyProducts from "../pages/verifyproducts";
import RemoveProduct from "../pages/removeproduct";
import CheckoutPage from "../pages/checkout";
import PaymentDetails from "../testdata/paymentdetails.json"
import PlaceOrderPage from "../pages/placeorder";
import ProductVerificationPage from "../pages/productverification";
import SubmitReview from "../pages/submitreview";

let homePage: HomePage;
let userLogin: UserLogin;
let logout: Logout;
let login: Login;
let productSearch: ProductSearch;
let addProductOne: AddProductOne;
let verifyProducts: VerifyProducts;
let removeProduct: RemoveProduct;
let checkoutPage: CheckoutPage;
let placeOrderPage: PlaceOrderPage;
let productVerificationPage: ProductVerificationPage;
let submitReview: SubmitReview;

test.describe('Automation Exercise', ()=>{
    
test.beforeEach(async({page})=>{
   
    homePage = new HomePage(page);
    userLogin = new UserLogin(page);
    logout = new Logout(page);
    login = new Login(page);
    productSearch = new ProductSearch(page);
    addProductOne = new AddProductOne(page);
    verifyProducts = new VerifyProducts(page);
    removeProduct = new RemoveProduct(page);
    checkoutPage = new CheckoutPage(page);
    placeOrderPage = new PlaceOrderPage(page);
    productVerificationPage = new ProductVerificationPage(page);
    submitReview = new SubmitReview(page);

    await page.goto('/');    
})

test("AE-001: Verify Homepage", async({page}, testInfo)=>{
    await homePage.verifyApplicationURL();
    await homePage.verifySignUpLink();
    await homePage.verifyProductLink();
   
    await page.screenshot({path: testInfo.outputPath ('Homepage.png'), fullPage: true});
})

test.skip("AE-002: User Registration", async({page}, testInfo)=>{
    await homePage.clickSignUpLink();
    const uniqueEmail = `sarah${Date.now()}@gmail.com`;
    await userLogin.createName(UserCredentials[0].name);
    await userLogin.createEmail(uniqueEmail);
    await userLogin.clickSignupButton();

    const {password, firstname, lastname, company, address, address2, state, city, zipcode, mobile} = UserCredentials[0];
    await userLogin.createUserInformation(password, firstname, lastname, company, address, address2, state, city, zipcode, mobile);  

    await userLogin.accountContinue();

    await logout.logoutFunctionality();
})

test("AE-003: Login", async({page}, testInfo)=>{
    await login.loginFunctionality(UserCredentials[0].email, UserCredentials[0].password);
    await page.screenshot({path: testInfo.outputPath ('LoginPage.png'), fullPage: true});

    await logout.logoutFunctionality();
})

test.skip("AE-004: Product Search", async({page}, testInfo)=>{
    await productSearch.searchProductFunctionality();
    await page.screenshot({path: testInfo.outputPath("Blue Top.jpeg")});
})

test.skip("AE-006: Add Product to Cart", async({page})=>{
    await addProductOne.clickProducts();
    await addProductOne.clickProductCategoryMen();
    await addProductOne.clickProductSubCategoryTshirts();
    await addProductOne.clickProductName();
    await addProductOne.clickContinueShoppingAndCart();
    await addProductOne.clickCart();
})

test("AE-007: Verify Product in Cart", async({page}, testInfo)=>{
    await addProductOne.clickProducts();
    await addProductOne.clickProductCategoryMen();
    await addProductOne.clickProductSubCategoryTshirts();
    await verifyProducts.viewProductFunctionality();
    await verifyProducts.selectQuantity("7");
    await verifyProducts.addToCartFunctionality();
    await addProductOne.clickContinueShoppingAndCart();
    await addProductOne.clickCart();
    await verifyProducts.cartVerification("7");

    await removeProduct.removeProductFunctionality();
    await removeProduct.cartEmptyVerification();
    await page.screenshot({path: testInfo.outputPath("CartEmpty.png"), fullPage: true});

})

test("AE-008: Checkout", async({page}, testInfo)=>{ 
    await login.loginFunctionality(UserCredentials[0].email, UserCredentials[0].password);
    await addProductOne.clickCart();
    await removeProduct.clearCartIfNotEmpty();
    await addProductOne.clickProducts();
    await addProductOne.clickProductCategoryMen();
    await addProductOne.clickProductSubCategoryTshirts();
    await verifyProducts.viewProductFunctionality();
    await verifyProducts.selectQuantity("7");
    await verifyProducts.addToCartFunctionality();
    await addProductOne.clickContinueShoppingAndCart();
    await addProductOne.clickCart();
    await checkoutPage.proceedToCheckoutFunctionality();
    await checkoutPage.checkoutDeliveryVerification();
    await checkoutPage.checkoutBillingVerification();
    await checkoutPage.checkoutProductVerification("7");
    await page.screenshot({path: testInfo.outputPath("Checkout.png"), fullPage: true});

    await placeOrderPage.enterMessage("Please deliver the product between 9 AM to 5 PM.");
    await placeOrderPage.clickPlaceOrderButton();
    await placeOrderPage.enterPaymentDetails(PaymentDetails.name, PaymentDetails.cardNumber, PaymentDetails.cvc, PaymentDetails.expiryMonth, PaymentDetails.expiryYear);
    await placeOrderPage.clickPayAndConfirmOrderButton();
    await placeOrderPage.verifyOrderPlacedSuccessfully();
    await page.screenshot({path: testInfo.outputPath("OrderPlaced.png"), fullPage: true});
    await placeOrderPage.clickDownloadInvoiceButton();
    await placeOrderPage.clickContinueButtonFunctionality();

})

test("AE-010: Product Verification", async({page}, testInfo)=>{
    await login.loginFunctionality(UserCredentials[0].email, UserCredentials[0].password);
    await addProductOne.clickProducts();
    await addProductOne.clickProductCategoryMen();
    await addProductOne.clickProductSubCategoryTshirts();
    await verifyProducts.viewProductFunctionality();
    await productVerificationPage.verifyProductDetails();
    await page.screenshot({path: testInfo.outputPath("ProductDetails.png"), fullPage: true});

    await submitReview.submitReviewFunctionality("Sarah", "sarah@example.com", "Great product!");
    await page.screenshot({path: testInfo.outputPath("SubmitReview.png"), fullPage: true});

})


})