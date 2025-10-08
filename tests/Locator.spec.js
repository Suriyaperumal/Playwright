import{test,expect} from "@playwright/test"

test("Locators",async({page})=>{
await page.goto("https://www.facebook.com/")
await page.locator("#email").fill("Suriyaperumals@gmail.com")
await page.locator("[type='password']").fill("12345678")
await page.locator("[type='submit']").click()
}),

test("Open Page",async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.locator("[placeholder='Username']").fill("Admin")
await page.locator("[placeholder='Password']").fill("admin123")
await page.locator("[type='submit']").click()
})