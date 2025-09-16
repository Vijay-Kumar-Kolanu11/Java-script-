//!CREATION OF AN ARRAY

//!LITERAL WAY
// let frontendSub = ["HTML","CSS",'JS','REACT']
// let details = ["Pavan",20,false]
// console.log(frontendSub) //['HTML', 'CSS', 'JS', 'REACT']
// console.log(typeof frontendSub) //object 
// console.log(details) // ["Pavan",20,false]
// console.log(typeof details) //object

//!CONSTRUCTOR OBJECT
// let recentMovies = new Array(4)
// recentMovies[0] = "Hit3"
// recentMovies[1] = "#Single"
// recentMovies[2] = "Shubham"
// recentMovies[3] = "Court"
// recentMovies[4] = "Chaava"
// console.log(recentMovies) //['Hit3', '#Single', 'Shubham', 'Court', 'Chaava']

//!ACCESSING THE ELEMENTS OF AN ARRAY
// let chickenItems = ["65","Biryani","Butter Masala","Mandi"]
// console.log(chickenItems[2])  //Butter Masala
// console.log(chickenItems[3]) //Mandi
// console.log(chickenItems[5]) //undefined
// console.log(chickenItems[-1]) //undefined

//!LENGTH
// console.log(chickenItems.length) //4

//!MULTIDIMENSION / NESTED ARRAY
// let trainer = [
//    ["Monty","Python",27],
//    ["Pavan","Core Java",25],
//    ["Yasin","Sql",28]
// ]

// console.log(trainer[1][2]) //25
// console.log(trainer[2][1]) //Sql
// console.log(trainer[0][1]) //Python

//!ADDING OR DELETING THE ELEMENTS  AT STARTING OR ENDING OF THE ARRAY
// let snacks = ["Samosa","Egg Puff"]
// console.log(snacks) // ["Samosa","Egg Puff"]
//*push()
// snacks.push("Egg Dosa","Chips","Punugulu")
// console.log(snacks) //['Samosa', 'Egg Puff', 'Egg Dosa', 'Chips', 'Punugulu']
//*pop()
// snacks.pop()
// console.log(snacks) // ['Samosa', 'Egg Puff', 'Egg Dosa', 'Chips']
//*unshift()
// snacks.unshift("PaniPuri","French Fries","Mirchi-Bajji")
// console.log(snacks) //['PaniPuri', 'French Fries', 'Mirchi-Bajji', 'Samosa', 'Egg Puff', 'Egg Dosa', 'Chips']
//*shift()
// snacks.shift()
// console.log(snacks) // ['French Fries', 'Mirchi-Bajji', 'Samosa', 'Egg Puff', 'Egg Dosa', 'Chips']

//!METHODS

//*1)toString()
// let arr1 = ["Marker","Charger","Remote","Laptop"]
// console.log(arr1.toString()) //Marker,Charger,Remote,Laptop
// console.log(typeof arr1.toString()) //string
//*2)concat(...arr)
// let frontend = ["Html","Css","Js","ReactJS"]
// let backend = ["Java",'Python']
// let database = ["Sql"]
// let fullstack = []
// console.log(fullstack.concat(frontend,backend,database)) //['Html', 'Css', 'Js', 'ReactJS', 'Java', 'Python', 'Sql']
//*3)join(separator)
// let arr3 = ["RCB","SRH","DC","PBKS","GT"]
// console.log(arr3.join("🏆")) //RCB🏆SRH🏆DC🏆PBKS🏆GT
// console.log(arr3.join(" ")) //RCB SRH DC PBKS GT
// console.log(typeof arr3.join()) //string
//*4)flat(depthValue)
// let arr4 = [1,2,3,[4,5,[6,7,[8,[9,[10,[11]]]]]]]
// console.log(arr4.flat()) //[1, 2, 3, 4, 5, Array(3)]
// console.log(arr4.flat(2)) //[1, 2, 3, 4, 5, 6, 7, Array(2)]
// console.log(arr4.flat(Infinity)) //[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
//*5)at(index)
// let arr5 = ["65","Biryani","Butter Masala","Mandi"]
// console.log(arr5.at(3)) //Mandi
// console.log(arr5.at(1)) //Biryani
// console.log(arr5.at(4)) //undefined
// console.log(arr5.at(-2)) //Butter Masala
//*6)slice(startIndex,endIndex)
// let arr6 = ["Mansion House","Magic Moments","OakSmith","Blenders Pride","Teachers"]
// console.log(arr6.slice(2)) // ['OakSmith', 'Blenders Pride', 'Teachers']
// console.log(arr6.slice(1,4)) // ['Magic Moments', 'OakSmith', 'Blenders Pride']
// console.log(arr6.slice(-3,-1)) //['OakSmith', 'Blenders Pride']
// console.log(arr6.slice(0,-2)) // ['Mansion House', 'Magic Moments', 'OakSmith']
// console.log(arr6.slice(4,0)) //[]
//*7)includes(searchElement,startIndex)
// let arr7 = ["Chicken Pakoda","Mango Pickle","Omlet","Fish Fry","Crispy Corn"]
// console.log(arr7.includes("Omlet")) //true
// console.log(arr7.includes("Soya Sticks")) //false
// console.log(arr7.includes("Mango Pickle",1)) //true
// console.log(arr7.includes("Mango Pickle",2)) //false
// console.log(arr7.includes("Fish Fry",-4)) //true
//*8)reverse()
// let arr8 = ["Curd Rice","Biryani","Dal Kichdi","Pulav"]
// console.log(arr8.reverse()) //['Pulav', 'Dal Kichdi', 'Biryani', 'Curd Rice']
//*9)sort()
// let arr9 = [5,2,7,1,4,3,10,30,15]
// console.log(arr9.sort()) //[1, 10, 15, 2, 3, 30, 4, 5, 7]

//*10)splice(startIndex,deleteCount,ElementsToBeAdded)
// let arr10 = ["Icecream","Gulab Jamun",'Double Ka Meeta']
//$Example1
// arr10.splice(1,1,"Kaju Katli")
// console.log(arr10) //['Icecream', 'Kaju Katli', 'Double Ka Meeta']

//$Example2
// arr10.splice(0,2,"Egg Puff")
// console.log(arr10) //['Egg Puff', 'Double Ka Meeta']

//$Example3
// arr10.splice(2,0,"Samosa","PaniPuri","Kachori")
// console.log(arr10) // ['Icecream', 'Gulab Jamun', 'Samosa', 'PaniPuri', 'Kachori', 'Double Ka Meeta']

//$Example4
// arr10.splice(-2,2,"Apricot Delight")
// console.log(arr10) // ['Icecream', 'Apricot Delight']

//$Example5
// arr10.splice(3,0,"Kunafa")
// console.log(arr10) //['Icecream', 'Gulab Jamun', 'Double Ka Meeta', 'Kunafa']

//!HIGHER ORDER METHODS

//!1)forEach(fn(element,index,array))

//*Example 1
// let arr1 = ["Monty","Pavan","Asnan"]
// arr1.forEach( (element,index,array)=>{
//       console.log(element+ " "+"Sir")
//       console.log(index)
//       console.log(array)
//     }
// )
//*Example 2
// let arr2 = [1,2,3,4,5,6,7,8,9,10]
// let forEachOutput = arr2.forEach((ele,ind,arr)=>{
//       return (`2 * ${ele} = ${2*ele}`)
    //   console.log(ind)
    //   console.log(arr)
    // }
// )
// console.log(forEachOutput)

//! 2)map(fn(element,index,array))
//*Example 1
// let prices = [429,99,125,200]
// prices.map(
//     (ele,ind,arr)=>{
//        console.log(ele*0.1)
//     }
// )
//*Example 2
// let mulOf2 = [1,2,3]
// let mapOutput = mulOf2.map((ele,ind,arr)=>{
//       return(`2 * ${ele} = ${2*ele}`)
//     }
// )
// console.log(mapOutput)  //['2 * 1 = 2', '2 * 2 = 4', '2 * 3 = 6']
//!3)filter(fn(element,index,array))
// let arr3 = [50,70,60,95,40]
// let filterOutput = arr3.filter((element,index,array)=>{
//     return element>50
// })
// console.log(filterOutput) //[70,60,95]

//!4)some(fn(element,index,array))
// let arr4 = [1,7,3,0,2]
// let someOutput = arr4.some((element)=>{
//     return element>3
// })
// console.log(someOutput)  //true

//!5)every(fn(element,index,array))
// let arr5 = [1,7,3,0,2]
// let everyOutput = arr5.every((element)=>{
//     return element
// })
// console.log(everyOutput)  //false

//!6)reduce(fn(accumulator,element,index,array),initialValue)
let arr6 = [1,2,3,4,5];
let sum=0;
for(let i=0;i<arr6.length;i++){
  sum += arr6[i]
}
console.log(sum)

let reducedOutput = arr6.reduce((sum,ele,ind,arr)=>{
   return sum+=ele
},0)
console.log(reducedOutput)