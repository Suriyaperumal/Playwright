import{test,expect} from "@playwright/test"

test("Hover",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/")
  await page.hover('//button[text()="Point Me"]')
  await page.waitForTimeout(3000)

})

test("dblclick",async({page})=>{
     await page.goto("https://testautomationpractice.blogspot.com/")
     await page.dblclick('//button[text()="Copy Text"]')
     await expect(page.locator('//input[@id="field2"]')).toBeVisible("Hello World!")
      await page.waitForTimeout(3000)
})

test("Wheel",async({page})=>{
     await page.goto("https://testautomationpractice.blogspot.com/")
     await page.mouse.wheel(0,1000)
    //  await page.dblclick('//button[text()="Copy Text"]')
    //  await expect(page.locator('//input[@id="field2"]')).toHaveText("Hello World!")
      await page.waitForTimeout(3000)
})

test("ScrollIntoView",async({page})=>{
     await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator('//a[text()="Youtube"]').scrollIntoViewIfNeeded()
      await page.waitForTimeout(3000)
})

test("drag and drop",async({page})=>{
 await page.goto("https://testautomationpractice.blogspot.com/")
 const drag=await page.locator('//div[@id="draggable"]')
 const drop=await page.locator('//div[@id="droppable"]')

 await drag.dragTo(drop)
 await page.waitForTimeout(3000)

})

test.only("rightclick",async({page})=>{
 await page.goto("https://testautomationpractice.blogspot.com/")
await page.click('//button[@class="start"]',{button:"right"})
 await page.pause()

 //await page.waitForTimeout(3000)

})




