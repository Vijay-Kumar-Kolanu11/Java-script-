let form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let nameField = document.getElementById("name");
  let nameFieldValue = document.getElementById("name").value;
  let phoneField = document.getElementById("phone");
  let phoneFieldValue = document.getElementById("phone").value;
  let passwordField = document.getElementById("password");
  let passwordFieldValue = document.getElementById("password").value;
  let cPasswordField = document.getElementById("cpassword");
  let cPasswordFieldValue = document.getElementById("cpassword").value;

  //!Name Field Validation
  if (nameFieldValue.length < 3 || nameFieldValue.length > 10) {
    alert("IDI OKA PERENA");
    nameField.style.border = "1px solid red";
  } else {
    console.log(nameFieldValue);
    nameField.style.border = "1px solid green";
  }
  //!Phone Field Validation
  let output = isNaN(phoneFieldValue);
  if (output ||  phoneFieldValue.length != 10) {
    alert("Please Check the phone number");
    phoneField.style.border = "1px solid red";
  } else {
    console.log(phoneFieldValue);
    phoneField.style.border = "1px solid green";
  }

  //!Password Field Validation
  if (passwordFieldValue != cPasswordFieldValue) {
    alert("Saraina password enter cheyandi");
    cPasswordField.style.border = "1px solid red";
  } else {
    console.log(cPasswordFieldValue);
    cPasswordField.style.border = "1px solid green";
  }
});

let password_eye = document.getElementById("password_eye")
let passwordField = document.getElementById("password")
let isPasswordVisible = false
password_eye.addEventListener("click",()=>{
    if(isPasswordVisible){
       passwordField.type="password"
       isPasswordVisible=false
    }else{
       passwordField.type="text"
       isPasswordVisible=true
    }
})

let cpassword_eye = document.getElementById("cpassword_eye")
let cpasswordField = document.getElementById("cpassword")
let isCPasswordVisible = false
cpassword_eye.addEventListener("click",()=>{
    if(isCPasswordVisible){
       cpasswordField.type="password"
       isCPasswordVisible=false
    }else{
       cpasswordField.type="text"
       isCPasswordVisible=true
    }
})