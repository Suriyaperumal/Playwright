import{test,expect} from "@playwright/test"


test.describe("Group1",async()=>{ // here we are using -g and group name in terminal
    test("test1",async()=>{
    console.log("Test1 started successfully ")
})
test("test2",async()=>{
    console.log("Test2 started successfully ")
})
test("test3",async()=>{
    console.log("Test3 started successfully ")
})
})

test.describe("Group2",async()=>{
test("test4",async()=>{
    console.log("Test4 started successfully ")
})
test("testg",async()=>{
    console.log("Test5 started successfully ")
})
})
