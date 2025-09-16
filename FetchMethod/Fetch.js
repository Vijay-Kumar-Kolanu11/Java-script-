//!FETCH()
//*The fetch method in JavaScript is used to make network requests to fetch resources (like JSON data, images, or any other files) from a server.
//*In Simpler Words , it helps us to extract the data from the api
//!then()
let data = fetch("https://fakestoreapi.com/products")
console.log(data)
data.then((res)=>{
    return res.json()
}).then((res)=>{
   console.log(res)
})

//!ASYNC AND AWAIT
//*async and await are keywords introduced in ECMAScript 2017 (ES8) that work together to simplify asynchronous JavaScript code
//*They help us to handle the promises gracefully
//!async - The async keyword is used to declare an asynchronous function. An asynchronous function returns a promise implicitly, which resolves to the value returned by the async function.

//!await - The await keyword can only be used inside an async function. It pauses the execution of the async function until the promise passed to await is settled.
//!handling using async and await
let fetchData1 = async()=>{
    let data = await fetch("https://fakestoreapi.com/products")
    let finalData = await data.json()
    let table = document.getElementById("container1")
    finalData.forEach((element)=>{
      table.innerHTML+=`
       <tr>
          <td>${element.id}</td>
          <td>${element.title}</td>
          <td>${element.description}</td>
          <td>${element.category}</td>
         <td><img src=${element.image} height=200 width=200></td>
         <td>${element.price}</td>
       </tr>
      `
    })
}
fetchData1()

//!Example 2
let fetchData2 = async()=>{
     let data = await fetch("https://api.github.com/users")
     let finalData = await data.json()
     let table = document.getElementById("container2")
     finalData.forEach((ele)=>{
        table.innerHTML+=`
         <tr>
            <td>${ele.id}</td>
            <td>${ele.login}</td>
            <td>${ele.type}</td>
            <td>${ele.user_view_type}</td>
            <td><img src=${ele.avatar_url} height=200 width=200></td>
            <td><a href=${ele.html_url}><button>GitHub</button></a></td>
         </tr>
        `
     })
}
fetchData2()

//!Example 3
let fetchData3 = async()=>{
   let data = await fetch('https://dummyjson.com/recipes')
   let finalData = await data.json()
   let finalRecipes = finalData.recipes
   let table = document.getElementById("container3")
   finalRecipes.forEach((ele)=>{
      table.innerHTML+=`
       <tr>
          <td>${ele.id}</td>
          <td>${ele.name}</td>
          <td>${ele.ingredients}</td>
          <td>${ele.instructions}</td>
          <td><img src=${ele.image} height=200 width=200></td>
       </tr>
      `
   })
}
fetchData3()

//!Example 4
let fetchData4 =  async()=>{
    let data = await fetch("https://dog.ceo/api/breeds/image/random")
    let finalData = await data.json()
    console.log(finalData)
    let section = document.getElementById("container4")
    section.innerHTML=`
     <img src=${finalData.message} height=400 width=350>
    `
}

//!Example 5
let fetchData5 = async()=>{
  let data = await fetch("https://api.jikan.moe/v4/anime")
  let finalData = await data.json()
  let animeData = finalData.data
  let table = document.getElementById("container5")
  animeData.forEach((ele)=>{
      console.log(ele)
      table.innerHTML+=`
       <tr>
         <td><img src=${ele.images.jpg.image_url}></td>
         <td><a href=${ele.trailer.url}><button>Trailer</button></a></td>
       </tr>
      `
  })
}
fetchData5()