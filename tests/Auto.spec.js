import{test,expect} from "@playwright/test"

test("Credentials",async({page})=>{
await page.goto("https://practicetestautomation.com/practice-test-login/")
await page.locator('//input[@id="username"]').fill("student")
await page.locator('//input[@id="password"]').fill("Password123")
await page.locator('//button[@id="submit"]').click()
await expect(page).toHaveURL("https://practicetestautomation.com/logged-in-successfully/")
await expect(page.locator("//strong[text()='Congratulations student. You successfully logged in!']")).toContainText("Congratulations")
await expect(page.locator('//a[text()="Log out"]')).toBeVisible()
await page.locator('//a[text()="Log out"]').click()
await page.waitForTimeout(2000)

}),

test("Credentials1",async({page})=>{
await page.goto("https://practicetestautomation.com/practice-test-login/")
await page.locator('//input[@id="username"]').fill("student1")
await page.locator('//input[@id="password"]').fill("Password123")
await page.locator('//button[@id="submit"]').click()
await expect(page.locator("//div[text()='Your username is invalid!']")).toBeVisible()
await expect(page.locator("//div[text()='Your username is invalid!']")).toHaveText("Your username is invalid!")
await page.waitForTimeout(2500)
}),

test("Credentials2",async({page})=>{
await page.goto("https://practicetestautomation.com/practice-test-login/")
await page.locator('//input[@id="username"]').fill("student")
await page.locator('//input[@id="password"]').fill("Password1234")
await page.locator('//button[@id="submit"]').click()
await expect(page.locator("//div[text()='Your password is invalid!']")).toBeVisible()
await expect(page.locator("//div[text()='Your password is invalid!']")).toHaveText("Your password is invalid!")
await page.waitForTimeout(3000)
})
