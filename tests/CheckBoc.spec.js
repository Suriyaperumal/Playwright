import{test,expect} from"@playwright/test"

test("Check",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator('//input[@id="sunday"]').check() // to click radio or check button 
    
    await expect(page.locator('//input[@id="sunday"]')).toBeChecked()

    await page.locator('//input[@id="sunday"]').uncheck() //to remove radio or check button 
    await page.waitForTimeout(3500)
}),

test("Uncheck",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator('//input[@id="male"]').check()
     

    await expect(page.locator('//input[@id="male"]')).toBeChecked()
     await page.locator('//input[@id="male"]').uncheck()

 

})
