//!VARIABLES
// console.log(a); //undefined
// var a = 10;

// console.log(b); //Uncaught ReferenceError: Cannot access 'b' before initialization
// let b = 20;

// console.log(c); //Uncaught ReferenceError: Cannot access 'c' before initialization
// const c = 30;

//!FUNCTIONS
//*Functions like normal, anonymous, and arrow are hoisted, but the values in function expressions completely depend on the keywords like var, let, and const.

//*NORMAL
// normal() //I AM NORMAL FUNCTION
// function normal(){
//     console.log("I AM NORMAL FUNCTION")
// }

//*ANONYMOUS
// anonymous() //Uncaught TypeError: anonymous is not a function
// var anonymous = function(){
//     console.log("I AM ANONYMOUS FUNCTION")
// }

//*ARROW
// arrow() //Uncaught ReferenceError: Cannot access 'arrow' before initialization
// let arrow = ()=>{
//     console.log("I AM ARROW FUNCTION")
// } 

