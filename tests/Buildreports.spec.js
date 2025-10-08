import{test,expect} from "@playwright/test"

test("UploadFiles",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
await page.locator('//input[@id="singleFileInput"]').setInputFiles("C:/Users/PERUMAL SHANKAR/Downloads/Aug_VIL_RECEIPT_7092893884_.pdf")
await page.locator('//button[text()="Upload Single File"]').click()
await page.waitForTimeout(3000)
await expect( page.locator('//p[@id="singleFileStatus"]')).toContainText("Single file selected: Aug_VIL_RECEIPT_7092893884_.pdf,")
})

// Reports are classified into 6 types
//list
//line
//dot
//html
//json
//junit 

// to get reports in terminal use --reporter=json