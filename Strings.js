//!WAYS OF CREATING A STRING

//!1)LITERAL WAY
// let str1 = 'Javascript'
// let str2 = "Hyderabad"
// console.log(str2) //Hyderabad
// console.log(typeof str2) //string

//!2)CONSTRUCTOR OBJECT
// let str3 = new String("Something")
// console.log(str3) //String {'Something'}
// console.log(typeof str3) //object

//!3)STRING INTERPOLATION / TEMPLATE STRINGS
// let firstName = `Virat`
// let lastName = `Kohli`
// let age = 37
// console.log(`My name is ${firstName} ${lastName} and my age is ${age}`) //My name is Virat Kohli and my age is 37

//!ACCESSING THE CHARACTERS OF A STRING
// let str = "BIRYANI"
// console.log(str[1]) //I
// console.log(str[5]) //N
// console.log(str[8]) //undefined
// console.log(str[-1]) //undefined
//!LENGTH
// console.log(str.length) //7

//!METHODS

//*1)charAt(index)
// let str1 = "MOBILE"
// console.log(str1.charAt(4)) //L
// console.log(str1.charAt(1)) //O
// console.log(str1.charAt(6)) //""
// console.log(str1.charAt(-1)) //""

//*2)charCodeAt(index)
// let str2 = "abc"
// console.log(str2.charCodeAt(0)) //97
// console.log(str2.charCodeAt(2)) //99

//*3)toUpperCase() and toLowerCase()
// let str3 = "SoMeThInG"
// console.log(str3.toUpperCase()) //SOMETHING
// console.log(str3.toLowerCase()) //something

//*4)repeat(count)
// let str4 = "chai"
// console.log(str4.repeat(3)) //chaichaichai

//*5)concat(...strings)
// let sub1 = "HTML"
// let sub2 = "CSS"
// let sub3 = "JS"
// console.log(sub1.concat(" ",sub2," ",sub3)) //HTML CSS JS

//*6)replace(oldString,newString) and replaceAll(oldString,newString)
// let str6 = "I LOVE YOU ONLY YOU"
// console.log(str6.replace("YOU","MYSELF")) //I LOVE MYSELF ONLY YOU
// console.log(str6.replaceAll("YOU","MYSELF")) //I LOVE MYSELF ONLY MYSELF

//*7)split(separator)
// let str7 = "NAGACHAITANYA🩷SAMANTHA"
// console.log(str7.split("🩷")) //['NAGACHAITANYA', 'SAMANTHA']
// console.log(str7.split("H")) //['NAGAC', 'AITANYA🩷SAMANT', 'A']

//*8)includes(searchString,startIndex)
// let str8 = "Market"
// console.log(str8.includes("a")) //true
// console.log(str8.includes("z")) //false
// console.log(str8.includes("r",0)) //true
// console.log(str8.includes("r",3)) //false
// console.log(str8.includes("e",-100)) //true

//*9)slice(startIndex,endIndex)
let str9 = "JAVASCRIPT"
console.log(str9.slice(2)) //VASCRIPT
console.log(str9.slice(3,8)) //ASCRI
console.log(str9.slice(-6,-3)) //SCR
console.log(str9.slice(4,-1)) //SCRIP
console.log(str9.slice(8,2)) //""

//*10)substring(startIndex,endIndex)
let str10 = "JAVASCRIPT"
console.log(str10.substring(2)) //VASCRIPT
console.log(str10.substring(3,8)) //ASCRI
console.log(str10.substring(-6,-3)) //""
console.log(str10.substring(4,-1)) //JAVA
console.log(str10.substring(8,2)) //VASCRI
