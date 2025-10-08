import { test, expect, chromium } from "@playwright/test"

test("windowHandle", async () => {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()


    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.waitForTimeout(3000)
    console.log(await page.title())

    const [newpage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator('//a[text()="OrangeHRM, Inc"]').click()
    ])

    await newpage.waitForLoadState()
    console.log(await newpage.title())

    const [newpage1] = await Promise.all([
        context.waitForEvent('page'),
        newpage.locator('(//div[@class="footer-main"]/ul/li)[1]').click()
    ])

    await newpage1.waitForLoadState()
    console.log(await newpage1.title())
})

