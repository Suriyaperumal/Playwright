import { test, expect } from "@playwright/test"

test("All", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator('//input[@placeholder="Enter Name"]').fill("Perumal")
    await page.fill('//input[@placeholder="Enter EMail"]', "Peru@gmail.com")
    await page.locator('//input[@placeholder="Enter Phone"]').fill("9876543210")
    await page.locator('//textarea[@id="textarea"]').fill("Korattur")


    await page.locator('//label[text()="Female"]').check()
    await page.waitForTimeout(3000)

    const locat = ['//label[text()="Monday"]', '//label[text()="Tuesday"]', '//label[text()="Friday"]']

    for (let chk of locat) {
        await page.locator(chk).check
    }

await page.pause()
await page.locator('//select[@id="country"]').selectOption({value:"australia"})
await page.locator('//select[@id="country"]').selectOption("India")
await page.locator('//select[@id="country"]').selectOption({index:3})
})