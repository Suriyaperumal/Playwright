import{test,expect} from "@playwright/test"

test("As",async({page})=>{
await page.goto("https://www.google.com/?zx=1757415913582&no_sw_cr=1")
await page.locator('//textarea[@name="q"]').fill("Ind")
await page.waitForTimeout(3000)

let auto= await page.locator('//div[@class="OBMEnb"]//ul//li').allTextContents()
console.log(auto)

for(let i=0;i<auto.length;i++){
    if(auto[i].trim().includes("IndiGo")){
        await page.waitForTimeout(3000)
         await page.locator('//div[@class="OBMEnb"]//ul//li').nth(i).click();
        break;
    }
}

})