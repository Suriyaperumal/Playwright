import{test,expect} from "@playwright/test"

test("Keyboard",async({page})=>{
    
    await page.fill('#name','peru@gmail.com')
    await page.keyboard.press("Control+A")
    await page.keyboard.press("Control+V")
    await page.keyboard.down("Tab")
    await page.keyboard.press("Shift+Tab")
    await page.keyboard.insertText("Perumal")
    await page.waitForTimeout(3000)
})

test.only("Keyboard1",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator('#name').click()
    await page.keyboard.down("Tab")
    await page.keyboard.down("Tab")
    await page.keyboard.insertText("7092893884")
    await page.waitForTimeout(3000)
})