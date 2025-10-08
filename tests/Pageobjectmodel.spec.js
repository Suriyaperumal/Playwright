import{test,expect} from "@playwright/test"
import Orangehrm from "./Js/Org"

test("pom",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    const print = new Orangehrm(page)
    print.login("Admin","admin123")

    await page.pause()

})