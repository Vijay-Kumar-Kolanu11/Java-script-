//!GLOBAL SCOPE
// var a = 10;
// let b = 20;
// const c = 30;
//*ACCESSING DIRECTLY
// console.log(a) //10
// console.log(b) //20
// console.log(c) //30
//*ACCESSING INSIDE A FUNCTION
// function anything(){
//     console.log(a) //10
//     console.log(b) //20
//     console.log(c) //30
// }
// anything()
//*ACCESSING INSIDE BLOCK
// {
//     console.log(a) //10
//     console.log(b) //20
//     console.log(c) //30
// }

//!LOCAL/FUNCTION SCOPE
// function something() {
//   var name1 = "Monalisa";
//   let name2 = "Priya";
//   const name3 = "Shakila";
//   console.log(name1) //Monalisa
//   console.log(name2) //Priya
//   console.log(name3) //Shakila
// }
// something();
//*ACCESSING DIRECTLY
// console.log(name1) //Uncaught ReferenceError: name1 is not defined
// console.log(name2) //Uncaught ReferenceError: name2 is not defined
// console.log(name3) //Uncaught ReferenceError: name3 is not defined
//*ACCESSING INSIDE BLOCK
// {
//   console.log(name1) //Uncaught ReferenceError: name1 is not defined
//   console.log(name2) //Uncaught ReferenceError: name2 is not defined
//   console.log(name3) //Uncaught ReferenceError: name3 is not defined
// }

//!BLOCK SCOPE
{
  var boy1 = "Anil";
  let boy2 = "Surya";
  const boy3 = "Naveen";
  //*ACCESSING INSIDE THE BLOCK
   console.log(boy1) //Anil
   console.log(boy2) //Surya
   console.log(boy3) //Naveen
}
//*ACCESSING DIRECTLY
console.log(boy1) //Anil
console.log(boy2) //Uncaught ReferenceError: boy2 is not defined
console.log(boy3) //Uncaught ReferenceError: boy3 is not defined
//*ACCESSING INSIDE THE FUNCTION
function nothing() {
  console.log(boy1); //Anil
  console.log(boy2); //Uncaught ReferenceError: boy2 is not defined
  console.log(boy3);//Uncaught ReferenceError: boy3 is not defined
}
nothing();
