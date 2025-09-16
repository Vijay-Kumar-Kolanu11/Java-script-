//!EVENTS
//*Events are actions or occurrences that happen as a result of user interaction or other activities in a web page or web application. These interactions can include things like clicking on an element, hovering over it with the mouse, submitting a form, pressing a key on the keyboard

//!addEventListener(event,function,useCapture)
//*addEventListener is a method in JavaScript used to attach an event handler to an element. It allows you to specify a function (event listener) that should be executed when a particular event occurs on the target element.

//!CLICK
//*The click event is used to detect when an element (such as a button, link, or any clickable item) is clicked by the user.
// let h1 = document.getElementById("heading")
// h1.addEventListener("click",()=>{
//     h1.style.color="white"
//     h1.style.background="seagreen"
//     h1.style.textAlign="center"
// })

//!DBLCLICK
//*The dblclick event in JavaScript occurs when a user double-clicks on an element using the mouse. This event is triggered when two consecutive click events happen within a short time interval on the same element.
// let img = document.getElementById("anushka")
// img.addEventListener("dblclick",()=>{
//     img.style.border="10px solid red"
//     img.style.borderRadius="50%"
// })

//!MOUSEENTER , MOUSELEAVE AND MOUSEMOVE
// let textarea = document.querySelector("textarea");
//!MOUSEENTER 
//*The mouseenter event in JavaScript occurs when the mouse cursor enters the boundaries of an element
// textarea.addEventListener("mouseenter", () => {
//   textarea.style.color = "white";
//   textarea.style.background = "black";
// });
//!MOUSELEAVE
//*The mouseleave event in JavaScript occurs when the mouse cursor leaves the boundaries of an element.
// textarea.addEventListener("mouseleave", () => {
//   textarea.style.color = "yellow";
//   textarea.style.background = "green";
// });
//!MOUSEMOVE
//*The mousemove event in JavaScript is triggered whenever the mouse pointer moves over an element.
// textarea.addEventListener("mousemove", () => {
//   let red = Math.round(Math.random() * 255);
//   let green = Math.round(Math.random() * 255);
//   let blue = Math.round(Math.random() * 255);
//   textarea.style.background = `rgb(${red},${green},${blue})`;
// });

//!INPUT AND CHANGE
let inputField = document.getElementById("inputField")
//!INPUT
//*The input event in JavaScript occurs whenever the value of an <input>, <textarea>, or <select> element changes as the user interacts with it. Unlike the change event, which fires when the element loses focus after its value has changed, the input event fires immediately when the value of the element is modified.
inputField.addEventListener("input",()=>{
    inputField.style.background="red"
    inputField.style.color="white"
})
//!CHANGE
//*The input event in JavaScript occurs whenever the value of an <input>, <textarea>, or <select> element changes as the user interacts with it. Unlike the change event, which fires when the element loses focus after its value has changed, the input event fires immediately when the value of the element is modified.
inputField.addEventListener("change",()=>{
    inputField.style.background="purple"
    inputField.style.color="white"
})