import { test, expect } from "@playwright/test"

test("dropfor", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/")
  
  let options = await page.locator('//select[@id="country"]/option').allTextContents()

  for (let i = 0; i < options.length; i++) {
    if (options[i].trim().includes("China")) {
      await page.locator('//select[@id="country"]').click()
      await page.locator('//select[@id="country"]/option').nth(i).click()
      break;
    }
  }
})

// test("dd",async({page})=>{
// await page.goto("https://testautomationpractice.blogspot.com/")
// let mul=["red","green","yellow"]
// await page.locator('//select[@class="form-control"][@id="colors"]').selectOption(mul)
// await page.waitForTimeout(3000)
// })
