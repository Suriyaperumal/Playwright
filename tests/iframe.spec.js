import{test,expect} from "@playwright/test"

test("iframes",async({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/")
    let frame=await page.frames()
    console.log("The available frames is "+frame.length)
    await page.waitForTimeout(3000)
    let frame1=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
    await frame1.fill('[name="mytext1"]','Hi Perumal')

    await page.pause()
    let frame2=await page.frameLocator('//frame[@src="frame_2.html"]').locator('//input[@name="mytext2"]')
    await frame2.fill("Johnny")

    let frame4= await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_4.html'})
    await frame4.fill('[name="mytext4"]','Perumal')
})