//!setTimeout(function,time)
setTimeout(()=>{
   console.log("DAD,Wake up and Attend Your Meeting")
},1000)

//!clearTimeout(id)
setTimeout(()=>{
    clearTimeout(killHim)
    document.writeln("<h1>RAHUL SIR CHALA MANCHODU,Lets not shoot at him</h1>")
},3000)
let killHim = setTimeout(()=>{
  document.writeln("<h1>Shoot at Rahul Sir</h1>")
},5000)

//!setInterval(function,time)
setInterval(()=>{
     document.writeln("<h1>Nana,Thoraga levandi meeting attend avandi</h1>")
},2000)

//!clearInterval(id)
let count = 0;
let meeting = setInterval(()=>{
    document.writeln("<h1>Nana,Thoraga levandi meeting attend avandi</h1>")
    count++;
    if(count==5){
        clearInterval(meeting)
        document.writeln("<h1>CHAMPA PAGULUTHADI,YENI SARLU CHEPTAVU 🤬</h1>")
    }
},1500)
