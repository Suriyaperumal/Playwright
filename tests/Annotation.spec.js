import{test,expect} from "@playwright/test"

test.only("demo",async({})=>{
    await expect(2).toBe(2)
}) // run only this test case

test.skip("demo1",async({})=>{
    await expect(2).toBe(2)
}) // skip only this test case

test.fail("demo2",async({})=>{
    await expect(2).toBe(2)
}) // fail the test case

test.fixme("demo3",async({})=>{
    await expect(2).toBe(2)
}) // It gives skipped in terminal ,but in report it gives some information

test("demo4",async({})=>{
    await expect(2).toBe(2)
}) // run only this test case