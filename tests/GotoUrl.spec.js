import {test,expect} from "@playwright/test";

test("Go to URL",async({page})=>{
 // test.slow()
  await  page.goto("https://www.facebook.com/");
  await expect(page).toHaveURL("https://www.facebook.com/")

  // await page.goto("https://www.ixigo.com/flights?utm_source=bing&utm_medium=paid_search_bing&utm_campaign=Generic_Search_Sept_bing&msclkid=8a7482d1cecf196b2d95ea69f3034a1d&utm_term=book%20flight%20to&utm_content=Flight%20Booking")

  // await page.goto("https://www.amazon.in/");
})