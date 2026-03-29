const {test,expect}= require('@playwright/test')

test("First Playwright Testcase", function display(){
    console.log("It is a first play wright test case based on names function");
})

test ("second playwright testcase",function (){
        console.log("It is a second play wright test case based on Annonymous function");
        
})

test("third playwright testcase",()=>{
      console.log("It is a third play wright test case based on Arrow function");
  
})