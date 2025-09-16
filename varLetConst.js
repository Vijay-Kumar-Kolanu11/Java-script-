//!DECLARATION WITHOUT INITIALIZATION
var a;
console.log(a); //undefined

let b;
console.log(b); //undefined

const c;
console.log(c); //Uncaught SyntaxError: Missing initializer in const declaration

//!REASSIGNING
var a = 10;
a="Saturday"
console.log(a); //Saturday

let b = 20;
b=false;
console.log(b); //false

const c = 30
c = "Stupid"
console.log(c) //Uncaught TypeError: Assignment to constant variable.

//!REDECLARATION
var a = 10;
var a = 20;
console.log(a); //20

let b = 20;
let b = false;
console.log(b); //Uncaught SyntaxError: Identifier 'b' has already been declared 

const c = 30;
const c = "Java"
console.log(c); //Uncaught SyntaxError: Identifier 'c' has already been declared