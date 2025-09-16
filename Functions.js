//!FUNCTION DECLARATION

//!1)NORMAL/GENERAL/COMMON FUNCTION
// function anything() {
//   let a = 10;
//   let b = 20;
//   console.log(a + b);
// }
// anything();
// anything();
// anything();
// anything();

//!BEHAVIOR OF FUNCTION
//*FUNCTION WITHOUT PARAMETER WITHOUT RETURN KEYWORD
// function greet(){
//     console.log("GOOD EVENING")
// }
// greet()
//*FUNCTION WITHOUT PARAMETER WITH RETURN KEYWORD
// function expressYourFeelings(){
//      return "I LOVE YOU"
// }
// console.log(expressYourFeelings())
//*FUNCTION WITH PARAMETER WITHOUT RETURN KEYWORD
// function add(a,b){
//     console.log(a+b)
// }  
// add(10,20)
// add(20,30)
//*FUNCTION WITH PARAMETER WITH RETURN KEYWORD
// function mul(a,b){
//     return a*b
// }
// console.log(mul(2,3))
// console.log(mul(30,10))

//!EXTRA PARAMETERS
// function extraParam(a,b,c){
//      console.log(a+b+c) //NaN
// }
// extraParam(1,2)
//!EXTRA ARGUMENTS
// function extraArgs(a,b){
//     console.log(a+b) //3
// }
// extraArgs(1,2,3)

//!FUNCTION EXPRESSION

//!1)ANONYMOUS FUNCTION
//*EXAMPLE 1
// let anonymous1 = function(){
//     console.log("I AM ANONYMOUS FUNCTION")
// }
// anonymous1()

//*EXAMPLE 2
// let anonymous2 = function(val1,val2){
//     return val1-val2
// }
// console.log(anonymous2(20,10))

//!2)ARROW FUNCTION
// let greet = (msg)=>{
//     console.log(msg)
// }
// greet("Good Evening")

//*Types

//!1)Explicit Return arrow Function
// let product1 = (a,b)=>{
//      return a*b
// }
// console.log(product1(10,10)) //100
//!2)Implicit Return arrow Function
//*Example 1
// let product2 = (a,b)=>a*b
// console.log(product2(10,10)) //100
//*Example 2
// let add1 = (a,b)=>console.log(a+b) //20
// add1(10,10)

//!BEHAVIOR OF ARROW FUNCTION

//*SINGLE PARAMETER
// let singleParam = msg =>{
//     console.log(msg)
// }
// singleParam("Hello")

//*NO PARAMETER
// let info =_=>{
//     console.log("Javascript Classes started")
// }
// info()

//!IMMEDIATE INVOKED FUNCTION EXPRESSION (IIFE)
//*NORMAL
// (function normal(){
//     console.log("Normal Function")
// })
// ();
//*ANONYMOUS
// (function(){
//     console.log("Anonymous Function")
// })();
//*ARROW
// (()=>{
//     console.log("ARROW FUNCTION")
// })();

//!HIGHER ORDER FUNCTIONS
//*HOFS are those functions that take another function as its argument and return a new function
//*CALLBACK Function are the values that are being passed as an argument to HOF
// let add = (a,b)=>{
//     return a+b
// }
// let sub = (a,b)=>{
//     return a-b
// }
// let mul = (a,b)=>{
//     return a*b
// }
// let calculator = (a,b,task)=>{
//     return task(a,b) 
// }
// console.log(calculator(20,20,add)) //40
// console.log(calculator(40,20,sub)) //20
// console.log(calculator(10,5,mul)) //50

//!NOTE:
//*In the above example calculator acts like a higher order function and the functions like add,sub,mul acts like the callback function

