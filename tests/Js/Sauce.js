import { expect } from "@playwright/test"

class Saude {
    constructor(page) {
        this.page = page;
        this.username = page.locator('//input[@id="user-name"]')
        this.password = page.locator('//input[@id="password"]')
        this.log = page.locator('//input[@id="login-button"]')

        this.productname = page.locator('//div[@class="inventory_item_name "]')
        this.productprice = page.locator('//div[@class="inventory_item_price"]')

        this.product1 = page.locator('//button[@id="add-to-cart-sauce-labs-backpack"]')
        this.product2 = page.locator('//button[@id="add-to-cart-sauce-labs-bike-light"]')
        this.cartlink = page.locator('//div[@id="shopping_cart_container"]')

        this.firstamount = page.locator('(//div[@class="inventory_item_price"])[1]')
        this.secondamount = page.locator('(//div[@class="inventory_item_price"])[2]')
        this.checkout = page.locator('//button[@id="checkout"]')

        this.Addressfirstname = page.locator('//input[@placeholder="First Name"]')
        this.Addresssecondname = page.locator('//input[@placeholder="Last Name"]')
        this.Addresspin = page.locator('//input[@placeholder="Zip/Postal Code"]')
        this.addressclick = page.locator('//input[@id="continue"]')

        this.totalamount = page.locator('//div[@class="summary_total_label"]')
        this.finish = page.locator("//button[@id='finish']")

        this.imageassert = page.getByAltText("Pony Express")
        this.successcheck = page.locator('//h2[@class="complete-header"]')
        this.backhome = page.locator('//button[@id="back-to-products"]')

        this.openmenu = page.locator('//button[@id="react-burger-menu-btn"]')
        this.logout = page.locator('//a[text()="Logout"]')


    }
    async pagelogin(uname, pword) {
        await this.username.fill(uname)
        await this.password.fill(pword)
        await this.log.click()

    }
    async productdetails() {
        const pdname = await this.productname.allTextContents()
        console.log("The product names are :" , pdname)
        const pdprice = await this.productprice.allTextContents()
        console.log("The product prices are :" , pdprice)
    }
    async addtocart() {
        await this.product1.click()
        await this.product2.click()
        await this.cartlink.click()
    }
    async productamount() {
        await expect(this.firstamount).toHaveText("$29.99");
        await expect(this.secondamount).toHaveText("$9.99");
        await this.checkout.click()
    }
    async checkoutdetails(fname, sname, pin) {
        await this.Addressfirstname.fill(fname)
        await this.Addresssecondname.fill(sname)
        await this.Addresspin.fill(pin)
        await this.addressclick.click()
    }
    async totaldetails() {
        await expect(this.totalamount).toHaveText("Total: $43.18")
        await this.finish.click()

    }
    async complete() {
        await expect(this.imageassert).toBeVisible()
        await expect(this.successcheck).toHaveText("Thank you for your order!")
        await this.backhome.click()
    }
    async logoutaction() {
        await this.openmenu.click()
        await this.logout.click()
    }

}
export default Saude;