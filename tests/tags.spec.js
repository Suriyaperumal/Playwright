import{test,expect} from "@playwright/test"


// to run particular test case use --grep="testname"
//to do not particular test case use --grep-invert="testname"

test("@reg test1",async()=>{
    console.log("Successfully executed")
})

test("@smoke test2",async()=>{
    console.log("2 Successfully executed")
})

test("@reg test3",async()=>{
    console.log("3 Successfully executed")
})

test("@smoke test4",async()=>{
    console.log("4 Successfully executed")
})

test("@reg@smoke test5",async()=>{
    console.log("5 Successfully executed")
})