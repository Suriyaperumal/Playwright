import{test,expect} from "@playwright/test"

test("SimpleAlert",async({page})=>{
    await page.goto("https://demo.automationtesting.in/Alerts.html")

    page.on('dialog',async dialog=>{
      console.log( dialog.type())
        console.log(dialog.message())
        expect(dialog.message("I am an alert box!"))
        await dialog.accept()
    })
    await page.waitForTimeout(3000)
    await page.locator('//button[@class="btn btn-danger"]').click()

}),

test("ConfirmAlert",async({page})=>{
    await page.goto("https://demo.automationtesting.in/Alerts.html")

    page.on('dialog',async dialog=>{
      console.log( dialog.type())
        console.log(dialog.message())
        expect(dialog.message("Press a Button !"))
        await dialog.accept()
    })
    await page.click('//a[text()="Alert with OK & Cancel "]')
     await page.waitForTimeout(3000)
    await page.click('//button[@onclick="confirmbox()"]')

}),

test("PromptAlert",async({page})=>{
    await page.goto("https://demo.automationtesting.in/Alerts.html")

    page.on('dialog',async dialog=>{
      console.log( dialog.type())
        console.log(dialog.message())
        expect(dialog.message("Please enter your name"))
        await dialog.accept("Playwright")
    })
    await page.click('//a[text()="Alert with Textbox "]')
     await page.waitForTimeout(3000)
    await page.click('//button[@class="btn btn-info"]')
    await expect(page.locator('//p[@id="demo1"]')).toHaveText("Hello Playwright How are you today")

})

