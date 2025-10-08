import{test,expect} from "@playwright/test"

test("Task",async({page})=>{
    await page.goto("https://practice.expandtesting.com/upload")
    await page.locator('//input[@id="fileInput"]').setInputFiles("C:/Users/PERUMAL SHANKAR/Downloads/Jul_AirtelReceipt.pdf")
    await page.locator('//button[text()="Upload"]').click()
    await page.waitForTimeout(5000)
    await expect(page.locator('//div[@id="uploaded-files"]')).toContainText("Jul_AirtelReceipt.pdf")
})

test("Task2",async({page})=>{
await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php")
await page.locator('//input[@id="filesToUpload"]').setInputFiles(["C:/Users/PERUMAL SHANKAR/Downloads/Jul_AirtelReceipt.pdf","C:/Users/PERUMAL SHANKAR/Downloads/Aug_AirtelReceipt.pdf"])

})