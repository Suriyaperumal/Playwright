import{test,expect} from "@playwright/test"

test("Navigation",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.reload()
    await page.viewportSize({width:1920,height:1080})
    await page.pause()
    await page.goBack() // used to go back
    await page.goForward() // used to go forward
    
    
})