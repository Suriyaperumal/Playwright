import{test,expect} from "@playwright/test"

test("wb",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    const table=await page.locator('//table[@id="productTable"]')
    const row=await table.locator('tbody tr')
    console.log("the row is"+await row.count())
 
    const ch=row.filter({
        has : await page.locator('td'),
        hasText :"Tablet"
    })
    await page.pause()
    await ch.locator('input').check()
        

    
})