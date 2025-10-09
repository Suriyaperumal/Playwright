// import{test,expect} from "@playwright/test"

// test("Screenshot",async({page})=>{
//     await page.goto("https://testautomationpractice.blogspot.com/")
//     await page.screenshot({path :'C:/Users/PERUMAL SHANKAR/OneDrive/Desktop/PlayWright/Screenshot.js'+'Home page.png'})
//     await page.screenshot({path :'C:/Users/PERUMAL SHANKAR/OneDrive/Desktop/PlayWright/Screenshot.js'+Date.now()+'Home page.png'})
// })//Date.now() gives some unique number for the screenshot

// test("Screenshot2",async({page})=>{
//    await page.goto("https://testautomationpractice.blogspot.com/")
//    await page.screenshot({path :'C:/Users/PERUMAL SHANKAR/OneDrive/Desktop/PlayWright/Screenshot.js'+ Date.now()+'full page.png',fullPage : true})
// })

// test.only("CarSS",async({page})=>{
//     await page.goto("https://www.amazon.in/")
//     await page.waitForTimeout(3000)
//     await page.locator("(//div[contains(@id,'CardInstancek')])[2]//ul/li[1]/span//img").screenshot({path :'C:/Users/PERUMAL SHANKAR/OneDrive/Desktop/PlayWright/Screenshot.js'+'Car.png'})
// })

// // test("AmazonSS",async({page})=>{
// //     await page.goto("https://www.amazon.in/")
// //     await page.locator('//input[@id="twotabsearchtextbox"]').screenshot({path :'C:/Users/PERUMAL SHANKAR/OneDrive/Desktop/PlayWright/Screenshot.js'+'Am.png'})
// // })