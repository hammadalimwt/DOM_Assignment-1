// Task 1 Start
let heading = document.getElementById("heading")
// heading.innerText = "Welcome to JavaScript DOM"  //Uncomment this to show the result
// Task 1 End


// Task 2 Start
let para1 = document.getElementById("para1")
let changeTextBtn = document.getElementById("changeTextBtn")

function changeText() {
    para1.innerText = "Paragraph text changed!"
}
// Task 2 End


// Task 3 Start
let changeBtnBg = document.getElementById("changeBtnBg")
let body = document.getElementById("body")

function changeBg() {
    body.style.backgroundColor = "lightblue"
}
// Task 3 End

// Task 4 Start
let alertBtn = document.getElementById("alertBtn")

function showAlert() {
    alert("DOM is working!")
}
// Task 4 End

// Task 5 Start
let inputField = document.getElementById("inputField")
let updateText = document.getElementById("updateText")
let changablePara = document.getElementById("changablePara")

function updatetext() {
    changablePara.innerText = inputField.value;
}
// Task 5 End