import{test,expect} from "@playwright/test"
import Saude from "./Js/Sauce"


test("Sauce",async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    

    const print = new Saude(page)
    await page.waitForTimeout(3000)
    await print.pagelogin("standard_user","secret_sauce");
    await print.productdetails();
    await print.addtocart();
    await print.productamount();
    await print.checkoutdetails("Suriya","Perumal","600080")
    await print.totaldetails();
    await print.complete();
    await print.logoutaction()
})