import{test,expect} from"@playwright/test"

test("Radio",async({page})=>{
await page.goto("https://letcode.in/radio")
await page.locator('//input[@id="yes"]').check()
await page.locator('//input[@name="one"][@id="one"]').check()
await expect(page.locator('//input[@id="maybe"]')).toBeDisabled
})

test("Assert",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    
    let check="For Selenium, Cypress & Playwright"
    await expect(page.locator('//span[text()="For Selenium, Cypress & Playwright"]')).toHaveText(check)
    let chech="Playwright"
    await expect(page.locator('//span[text()="For Selenium, Cypress & Playwright"]')).toContainText(chech)
    await expect(page.locator('//input[@id="name"]')).toBeEditable()
    await expect(page.locator('//input[@id="name"]')).toBeEmpty()
    await expect(page.locator('//input[@id="name"]')).toBeEnabled()
     await page.locator('//input[@id="name"]').fill("jack")
    await expect(page.locator('//input[@id="name"]')).toHaveValue("jack")
    await page.reload()

    //await page.pause()


})