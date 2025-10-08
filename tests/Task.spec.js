// Use Build in locators in FaceBook Page 
import{test,expect} from "@playwright/test"

test("Facebook login",async({page})=>{
    await page.goto("https://www.facebook.com/")
    await expect (page.getByAltText("Facebook")).toBeVisible()
    await page.getByPlaceholder("Email address or phone number").fill("Suriyaperumals@123")
    await page.getByPlaceholder("Password").fill("Jack[eiuty")
    await page.getByRole('button',{name:'login'}).click()
}),

test.only("HRM",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator('//input[@name="username"]').fill("Admin")
    await page.locator('//input[@type="password"]').fill("admin123")
    await page.locator('//button[@type="submit"]').click()
    await expect(page.locator('//label[text()="Username"]')).toBeVisible
    
    await page.waitForTimeout(3500)
})