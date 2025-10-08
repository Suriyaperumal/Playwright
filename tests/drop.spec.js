import{test,expect} from "@playwright/test"

test("drop",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")

//await page.locator('//select[@id="country"]').selectOption("India") // using test
//await page.locator('//select[@id="country"]').selectOption({index:6}) // using index
await page.locator('//select[@id="country"]').selectOption({value:"australia"}) // using value
await page.waitForTimeout(3000)
let text=await page.locator('//select[@id="country"]//option').allTextContents() // to get the text 
let total=await page.locator('//select[@id="country"]//option').count() // to get total count
console.log("The overall count is ....",total)

for(let i=0;i<text.length;i++){
    console.log(text[i])
    
       
    }
   
    



})
