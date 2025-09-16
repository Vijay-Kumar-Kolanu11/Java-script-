//!IF
// let area = "lbnagar"
// if(area=="chaitanyapuri"){
//    console.log("AMMA TODU ADANGA NARIKESTA")
// }
//!IF-ELSE
// if(area=="chaitanyapuri"){
//     console.log("AMMA TODU ADANGA NARIKESTA")
// }else{
//     console.log("DEBALU PADTAYI")
// }
//!ELSE-IF
// let amount = 50;
// if (amount >= 350) {
//   console.log("PISTA HOUSE CHICKEN BIRIYANI");
// } else if (amount > 200 && amount <= 300) {
//   console.log("RAGHVENDRA VEG FRIED RICE");
// } else if (amount > 100 && amount <= 200) {
//     console.log("GO AND EAT SOME TIFFINS")
// } else {
//     console.log("MOOSKONI PG LO THINU")
// }
//!SWITCH CASE
//*EXAMPLE 1:
// let trainer = "RAHUL";
// switch (trainer) {
//   case "ABBAS":console.log("PROGRAMMING TRAINER");
//                          break;
//   case "PAVAN":console.log("CORE JAVA TRAINER");
//                          break;
//   case "MONTY":console.log("PYTHON TRAINER");
//                          break;
//   case "YASIN": console.log("SQL TRAINER");
//                          break;
//   case "SHUBHAM":console.log("WEB TRAINER");
//                          break;
//   default:console.log("HE IS NOT A TRAINER");
// }

//*EXAMPLE 2:
let amount = 250;
switch (true) {
  case amount >= 350:
    console.log("PISTA HOUSE CHICKEN BIRIYANI");
    break;
  case amount > 200 && amount <= 300:
    console.log("RAGHVENDRA VEG FRIED RICE");
    break;
  case amount > 100 && amount <= 200:
    console.log("GO AND EAT SOME TIFFINS");
    break;
  default:
    console.log("MOOSKONI PG LO THINU");
}
