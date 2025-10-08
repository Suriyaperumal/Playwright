import { test, expect } from "@playwright/test"

test("dropfor", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/")
  
  page.on('dialog',async dialog=>{
    console.log(dialog.type()) // check alert type
    console.log(dialog.message()) // check alert message
    expect(dialog.message("Please enter your name:"))
    await dialog.accept("Perumal")
  })

  //await page.click('//button[@id="alertBtn"]') // simpe alert 
  await page.waitForTimeout(3000)
  //await page.click('//button[@id="confirmBtn"]') // confirmation alert
  await page. click('//button[@id="promptBtn"]') // In prompt you have to pass the value in accept("Perumal") ot dismiss()
 

})