//!SPREAD OPERATOR
//*Arrays
// let frontend = ["Html","Css","Js","React"]
// let backend = ["Java","Python"]
// let database = ["Sql"]
// let fullstack = [...frontend,...backend,...database]
// console.log(fullstack) //['Html', 'Css', 'Js', 'React', 'Java', 'Python', 'Sql']

//*Objects
// let obj1 = {
//     name:"Arjun",
//     girlfriend:"Preeti"
// }
// let obj2 = {
//    dogName:"Preeti"
// }
// let finalObj = {...obj1,...obj2}
// console.log(finalObj) //{name: 'Arjun', girlfriend: 'Preeti', dogName: 'Preeti'}

//*string to Array
// let str = "Something"
// let arr = [...str]
// console.log(arr) //['S', 'o', 'm', 'e', 't', 'h', 'i', 'n', 'g']
//*Array to Object
// let randomThings = ["Marker","Laptop","Stupid Fellows"]
// let obj = {...randomThings}
// console.log(obj) //{0: 'Marker', 1: 'Laptop', 2: 'Stupid Fellows'}

//!REST PARAMETER
function something(a,b,c,...rest){
   console.log(a) //1
   console.log(b) //2
   console.log(c) //3
   console.log(rest) //[4,5,6,7,8,9]
}
something(1,2,3,4,5,6,7,8,9)