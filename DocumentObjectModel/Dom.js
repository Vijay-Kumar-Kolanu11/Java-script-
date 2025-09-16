//!DOCUMENT OBJECT MODEL
//*When our browser renders our html page it creates a tree like sturucture interally knows "DOM"
//*DOM is a standard for how to get, change, add, or delete HTML elements.
// console.dir(document)

//!ACCESSING THE HTML ELEMENTS
//*TO ACCESS THE HTML ELEMENTS DOM PROVIDES 2 WAYS
//*1)DIRECT ACCESS
//*2)INDIRECT ACCESS

//!1)Direct Access
// console.log(document.all)
// console.log(document.head)
// console.log(document.title)
// console.log(document.body)
// console.log(document.images)
// console.log(document.links)
// console.log(document.forms)

//!2)Indirect Access
//*IT PROVIDES 6 DIFFERENT INBUILT METHODS TO ACCESS THE HTML ELEMENTS
//*1)getElementById()
//*2)getElementsByClassName()
//*3)getElementsByTagName()
//*4)getElementsByName()
//*5)querySelector()
//*6)querySelectorAll()

//!1)getElementById()
//* getElementById is a method in JavaScript that allows you to access an HTML element in a document by its unique id attribute
//*EXAMPLES:
// let h1 = document.getElementById("heading");
// console.dir(h1);
// h1.style.color = "white";
// h1.style.backgroundColor = "seagreen";

// let btn = document.getElementById("btn");
// console.dir(btn);
// btn.style.color = "white";
// btn.style.backgroundColor = "royalblue";
// btn.style.padding = "15px 50px";

//!2)getElementsByClassName()
//* getElementsByClassName is another method in JavaScript that allows you to select elements in the DOM based on their class names. This method returns a live HTMLCollection of all elements in the document that have the specified class name
//*EXAMPLE:
// let poster = document.getElementsByClassName("poster")
// console.log(poster)
// for(let i=0;i<poster.length;i++){
//     poster[i].style.border="10px solid red"
//     poster[i].style.borderRadius = "50%"
// }

//!3)getElementsByTagName()
//*getElementsByTagName is a method in JavaScript that allows you to select elements in the DOM based on their tag name. This method returns a live HTMLCollection of all elements in the document that have the specified tag name
//*EXAMPLE:
// let anchors = document.getElementsByTagName("a")
// console.log(anchors)
// for(let i=0;i<anchors.length;i++){
//     anchors[i].style.border="5px solid green"
//     anchors[i].style.fontSize="35px"
// }

//!4)getElementsByName()
//* getElementsByName() is a method in JavaScript that allows you to select elements in the DOM based on their name attribute. This method returns a live NodeList of all elements in the document that have the specified name attribute.
//*EXAMPLE:
// let passwordField = document.getElementsByName("password")
// console.log(passwordField)
// for(let i=0;i<passwordField.length;i++){
//     passwordField[i].style.padding="10px 150px"
// }

//!5)querySelector()
//*querySelector() is a method in JavaScript that allows you to select the first element within the document that matches a specified CSS selector.
//#ID(#)
// let heading1 = document.querySelector("#heading")
// console.log(heading1)
// heading1.style.color="red"
//#CLASS(.)
// let poster1 = document.querySelector(".poster")
// console.log(poster1)
// poster1.style.borderRadius =" 50%"
//#TAGNAME
// let anchor1 = document.querySelector("a")
// console.log(anchor1)
// anchor1.style.fontSize="40px"

//!6)querySelectorAll()
//*querySelectorAll() is a method in JavaScript that allows you to select all elements within the document that match a specified CSS selector. This method returns a static NodeList containing references to all matching elements
//#ID(#)
// let heading2 = document.querySelectorAll("#heading")
// console.log(heading2)
// for(let i=0;i<heading2.length;i++){
//     heading2[i].style.backgroundColor="black"
// }
//#CLASS(.)
// let poster2 = document.querySelectorAll(".poster")
// console.log(poster2)
// for(let i=0;i<poster2.length;i++){
//     poster2[i].style.border="15px solid purple"
// }
//#TAGNAME
// let anchor2 = document.querySelectorAll("a")
// console.log(anchor2)
// for(let i=0;i<anchor2.length;i++){
//     anchor2[i].style.border="10px solid red"
// }

//!Difference between queryselector() and queryselectorall()
//*querySelector() is used when you need to select a single element or the first element that matches a CSS selector, while querySelectorAll() is used when you need to select multiple elements that match the CSS selector.

//!write() and writeln()
//*write() and writeln() methods are used to write content to the HTML document. However, they differ in how they handle line breaks
//!write()
//* The write() method writes the specified content to the document without appending a newline character at the end.
// document.write("Hello Stupid Fellows")
// document.write("<h1>Good Evening</h1>")
//#Difference
// document.write("EE SALA CUP NAMDE")
// document.write("EE SALA CUP NAMDE")
//!writeln()
//*The writeln() method writes the specified content to the document appending a newline character at the end.
// document.writeln("Hello Stupid Fellows")
// document.writeln("<h1>Good Evening</h1>")
//#Difference
// document.writeln("EE SALA CUP NAMDE")
// document.writeln("EE SALA CUP NAMDE")

//!Access the text content written between the tags
// let heading = document.getElementById("rcb")
//!INNERTEXT
//*can access only content which is visble on the ui.
// console.log(`innerText : ${heading.innerText}`) //innerText : EE SALA CUP 🏆
//!TEXTCONTENT
//* can access all the content if it is hidden.
// console.log(`textContent : ${heading.textContent}`) //textContent : EE SALA CUP NAMDU 🏆
//!INNERHTML
//*can access all the html Structure along with the text Content inside it.
// console.log(`innerHTML : ${heading.innerHTML}`) //innerHTML : EE SALA CUP <b style="display: none">NAMDU</b> 🏆

//!setting the textContent
// let container = document.querySelector("#container")
// let setTheContent = ()=>{
//     container.innerText = "HELLO FROM INNERTEXT"
//     container.textContent = "HELLO FROM TEXTCONTENT"
//     container.innerHTML =`<h1 style=color:white;background-color:black;>HELLO FROM INNERHTML</h1>
//     <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consequuntur, necessitatibus unde laudantium optio omnis quisquam possimus dolor ad odit corporis?</p>`
// }

//!GETTING THE ATTRIBUTES
//*getAttribute() and getAttributeNode() are methods used to retrieve attribute values of an HTML element, but they serve slightly different purposes
// let heading = document.querySelector("h1");
//!1)getAttribute()
//*The getAttribute() method is used to retrieve the value of a specific attribute of an HTML element.
// console.log(heading.getAttribute("id")) //something
// console.log(heading.getAttribute("class")) //anything
// console.log(heading.getAttribute("style")) //null
//!2)getAttributeNode()
//*The getAttributeNode() method is used to retrieve the attribute node itself, rather than just its value.
// console.log(heading.getAttributeNode("id")) //id="something"
// console.log(heading.getAttributeNode("class")) //class="anything"
// console.log(heading.getAttributeNode("style")) //null
//!Setting the attributes
// let para = document.querySelector("p")
//!setAttribute()
//*In JavaScript, setAttribute is a method that allows you to set an attribute on a specified element in the HTML DOM (Document Object Model). It is primarily used to dynamically add or modify attributes of HTML elements.
// console.log(para)
// para.setAttribute("id","pavan")
// para.setAttribute("class","monty")
// para.setAttribute("title","asnan")
// para.setAttribute("rahul","webTech")

// let heading = document.querySelector("h1")
//!Removing the attributes
//!removeAttribute()
//*In JavaScript, removeAttribute is a method used to remove a specified attribute from an HTML element in the DOM (Document Object Model). This method is commonly used to dynamically manipulate the attributes of HTML elements.
// let removingAttributes = ()=>{
//    heading.removeAttribute("title")
//    heading.removeAttribute("class")
//    heading.removeAttribute("id")
// }
//!Accessing all the attributes
//!attributes
//*In JavaScript, the attributes property of an HTML element provides access to a collection of all the attributes of that element. This collection is represented as a NamedNodeMap, which is similar to an array but contains nodes with key-value pairs representing attributes.
// console.log(heading.attributes)
//!Determining all the classNames
//!className
//*fetches the name of the class of the targeted element
// console.log(heading.className)

//!CLASSLIST
//*In JavaScript, the classList property provides an interface to manipulate the classes of an HTML element. It offers a convenient way to add, remove, toggle, and check for the presence of CSS classes on an element.
// let para = document.querySelector("p");
// let dealWithClass = () => {
//*add(class1, class2, ...): Adds one or more classes to the element. If the class is already present, it will not add it again.
//   para.classList.add("trust", "communication", "time", "misunderstanding");
//*remove(class1, class2, ...): Removes one or more classes from the element.
//   para.classList.remove("communication", "time");
//*toggle(class): Toggles the presence of a class. If the class is present, it removes it; if it's absent, it adds it.
//   para.classList.toggle("thirdPerson");
//*contains(class): Checks if the element has a specific class. Returns true if the class is present, false otherwise.
//   console.log(para.classList.contains("trust")); //true
//   console.log(para.classList.contains("time")); //false
//   console.log(para.classList.contains("thirdPerson")); //true //false
//*item(index): Returns the class name at the specified index. This is useful when you want to access a class by its position.
//   console.log(para.classList.item(1)); //misunderstanding
//   console.log(para.classList.item(2)); //thirdPerson //null
//*length: Returns the number of classes on the element.
//   console.log(para.classList.length); //3 //2
// };

//!createElement()
//*used to dynamically create HTML elements.t()
// let h1 = document.createElement("h1")
// let para = document.createElement("p")
// let btn = document.createElement("button")

//!createTextNode()
//*used to create a new text node. Text nodes are used to represent textual content within HTML elements.
// let h1Text = document.createTextNode("This is H1 text")
// let pText = document.createTextNode("This is Para text")
// let btnText = document.createTextNode("Click")

//!createComment()
//*used to create a comment node in the HTML DOM (Document Object Model). Comment nodes are used to insert comments into the HTML structure, which are not rendered by the browser but can be useful for adding notes or annotations to the HTML code.
// let comment = document.createComment("This is a comment created using DOM")

//!appendChild()
//*appendChild is a method used to append a single node (element, text node, etc.) as the last child of a parent node.
// h1.appendChild(h1Text)
// para.appendChild(pText)
// btn.appendChild(btnText)
// console.log(h1)
// console.log(para)
// console.log(btn)

//!append()
//*append is a newer method introduced in JavaScript, and it is used to append one or more nodes or DOMString objects to a parent node.
// h1.append(h1Text,pText,btnText)
// para.append(pText)
// btn.append(btnText)

//!Displaying content on UI
// let bodyTag = document.body
// bodyTag.append(h1,para,btn) 

//!childNodes and children
// let body = document.body
//!childNodes
//*contains all child nodes (including element nodes, text nodes, comment nodes, etc.).
// console.log(body.childNodes)
//!children
//*contains only the element nodes (i.e., the child elements) of the current node.
// console.log(body.children)

//!insertBefore()
//*insertBefore is a method used to insert a new node before an existing child node of a specified parent node in the HTML DOM (Document Object Model). This method provides a way to dynamically insert elements or nodes at specific positions within a parent node's children.
// let parent = document.body
// let heading = document.querySelector("h1")
// let para = document.querySelector("p")
// let btn = document.querySelector("button")
// parent.insertBefore(btn,para)
// parent.insertBefore(btn,heading)
// parent.insertBefore(para,btn)

//!replaceChild()
//*This method replaces an existing child node (oldChild) with a new child node (newChild).
let kidnapOperation = ()=>{
    let hospital = document.getElementById("hospital")
    let Raj = document.getElementById("toBeReplaced")
    let Bantu = document.createElement("li")
    Bantu.textContent = "Bantu"
    hospital.replaceChild(Bantu,Raj)
}
//!removeChild()
//*This method removes a specified child node from the DOM.
let murderOperation = ()=>{
     let hospital = document.getElementById("hospital")
     let nurse = document.getElementById("willBeDeadSoon")
    hospital.removeChild(nurse)
}