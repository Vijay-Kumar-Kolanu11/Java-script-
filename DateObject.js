//!DATE OBJECT
let date = new Date()
console.log(date) //Sat May 24 2025 18:07:18 GMT+0530 (India Standard Time)

//!Date Methods
console.log(date.toDateString()) //Sat May 24 2025
console.log(date.getDate()) //24
console.log(date.getMonth()) //4
console.log(date.getFullYear()) //2025
console.log(date.getDay()) //6
//!Time Methods
console.log(date.toTimeString()) //18:11:33 GMT+0530 (India Standard Time)
console.log(date.getHours()) //18
console.log(date.getMinutes()) //12
console.log(date.getSeconds()) //58
console.log(date.getMilliseconds()) //621
//!Set Methods
date.setDate(14)
date.setMonth(1)
date.setFullYear(2024)
console.log(date)

