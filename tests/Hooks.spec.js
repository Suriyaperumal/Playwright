import {test,expect} from "@playwright/test"

test.beforeAll("ExecuteFirst",async({})=>{
console.log("Launching Browser")
})

test.beforeEach("Url",async({page})=>{
 await page.goto("https://www.saucedemo.com/")
})

test("test1",async({page})=>{
await page.locator('//input[@placeholder="Username"]').fill("standard_user")
}) 

test("test2",async({page})=>{
await page.locator('//input[@placeholder="Username"]').fill("problem_user")
})

test("test3",async({page})=>{
await page.locator('//input[@placeholder="Username"]').fill("visual_user")
})



test.afterEach("LogOut",async({page})=>{
    await page.locator('//input[@placeholder="Password"]').fill("secret_sauce")
    await page.locator('//input[@id="login-button"]').click()
await page.locator('//button[@id="react-burger-menu-btn"]').click()
await page.click('//a[@id="logout_sidebar_link"]')
})

test.afterAll("LogoutMessage",async({})=>{
 console.log("Executed succesful")
})
   
