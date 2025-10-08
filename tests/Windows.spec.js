import{test,expect, chromium} from "@playwright/test"

test("Multiple tab",async()=>{
    const browser=await chromium.launch()
    const context = await browser.newContext()
    const page1=await context.newPage()
     const page2=await context.newPage()
     

     await page1.goto("https://playwright.dev/docs/frames")
     await page1.waitForTimeout(3000)
     console.log(await page1.title())

     await page2.goto("https://ui.vision/demo/webtest/frames/")
    await page2.waitForTimeout(3000)
     console.log(await page2.title())
})