import{test,expect} from "@playwright/test"

test("Uncheck",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    const locat=['//input[@id="sunday"]','//input[@id="tuesday"]','//input[@id="thursday"]']

    for(let print of locat){
        await page.locator(print).check()
        await expect(page.locator(print)).toBeChecked
        //await page.waitForTimeout(3000) // wait for 3 seconds
        await page.pause()

    }
})