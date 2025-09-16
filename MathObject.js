//!PI
// console.log(Math.PI) //3.141592653589793
//!max(...values)
// console.log(Math.max(7,2,4,3,1,10)) //10
//!min(...values)
// console.log(Math.min(7,2,4,3,1,10)) //1
//!sqrt(number)
// console.log(Math.sqrt(81)) //9
// console.log(Math.sqrt(9)) //3
// console.log(Math.sqrt(-4)) //NaN
//!cbrt(number)
// console.log(Math.cbrt(125)) //5
// console.log(Math.cbrt(64)) //4
// console.log(Math.cbrt(-4)) //-1.5874010519681996
//!pow(base,power)
// console.log(Math.pow(2,3)) //8
// console.log(Math.pow(5,4)) //625
//!sign(number)
// console.log(Math.sign(-10)) //-1
// console.log(Math.sign(0)) //0
// console.log(Math.sign(12)) //1
// console.log(Math.sign(-0)) //-0
//!abs(number)
// console.log(Math.abs(-10)) //10
// console.log(Math.abs(-5.25)) //5.25
// console.log(Math.abs(23.2)) //23.2
//!trunc(number)
// console.log(Math.trunc(-6.25)) //-6
// console.log(Math.trunc(100.34)) //100
//!round(number)
// console.log(Math.round(4.55)) //5
// console.log(Math.round(4.12)) //4
// console.log(Math.round(4.09)) //4
// console.log(Math.round(4.8)) //5
//!ceil(number)
// console.log(Math.ceil(-2.8)) //-2
// console.log(Math.ceil(-1.3)) //-1
// console.log(Math.ceil(-0.1)) //0
// console.log(Math.ceil(0.9)) //1
// console.log(Math.ceil(1.3)) //2
// console.log(Math.ceil(2.8)) //3
//!floor(number)
// console.log(Math.floor(-2.8)) //-3
// console.log(Math.floor(-1.3)) //-2
// console.log(Math.floor(-0.1)) //-1
// console.log(Math.floor(0.9)) //0
// console.log(Math.floor(1.3)) //1
// console.log(Math.floor(2.8)) //2
//!random()
console.log(Math.random())
console.log(Math.random()*10)
console.log(Math.round(Math.random()*10)) 
console.log(Math.trunc(Math.random()*10)) 
console.log(Math.ceil(Math.random()*10)) //1-10
console.log(Math.floor(Math.random()*10)) //0-9
//*NOTE:TO GENERATE RANDOM VALUES BETWEEN A SPECIFIC RANGE USE THE BELOW FORMULA
//$ Math.random()*(EndRange-StartRange)+StartRange
//*400-420
console.log(Math.round(Math.random()*(420-400)+400))
