import{test,expect, chromium} from "@playwright/test"

test("own",async()=>{
const browser=await chromium.launch();
const context=await browser.newContext()
const page=await context.newPage()

await page.goto("https://www.orangehrm.com/")
await page.waitForTimeout(3000)
console.log(await page.title())


const [newpage]=await Promise.all([
 context.waitForEvent('page'),
 page.locator("//div[@class='footer-main']//ul/li/a[contains(text(),'About')]").click()
])

await newpage.waitForLoadState()
console.log(await newpage.title())


const [newpage1]=await Promise.all([
    context.waitForEvent('page'),
    newpage.locator("//div[@class='footer-main']//ul/li/a[contains(text(),'Support')]").click()
])

await newpage1.waitForLoadState()
console.log(await newpage1.title())

})