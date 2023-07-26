const numbers = document.querySelectorAll(".calculator-button-numbers");
const larr = document.getElementById("larr")
const cancel = document.getElementById("cancel");
const add = document.getElementById("add");
const subtract = document.getElementById("subtract")
const multi = document.getElementById("multi")
const result = document.getElementById("result");
const divide = document.getElementById("divide")

let newScreenNumber1 = document.getElementById("screen-number1");
let newScreenOperatio = document.getElementById("screen-operation");
let newScreenNumber2 = document.getElementById("screen-number2");


let number1;
let number2;
let operation = null;

numbers.forEach(button => {
    button.addEventListener("click", eventButton)
})

function eventButton(event){
    if ( operation === null || newScreenOperatio.textContent === ""){
        let printNumber = Number(event.target.textContent)
        document.getElementById("screen-number1").textContent += printNumber
        number1 = Number(newScreenNumber1.textContent)
    } else {
        let printNumber2 = Number(event.target.textContent)
        document.getElementById("screen-number2").textContent += printNumber2
        number2 = Number(newScreenNumber2.textContent)
    }
}

function editScreen(){
    if (newScreenNumber2.textContent !== ""){
        let newStringNumber2 = (newScreenNumber2.textContent).slice(0,-1);
        document.getElementById("screen-number2").textContent = newStringNumber2
    } else if (newScreenOperatio.textContent !== ""){
        let newStringOperation = (newScreenOperatio.textContent.replaceAll(' ', '')).slice(0,-2);
        document.getElementById("screen-operation").textContent = newStringOperation
    } else if (newScreenNumber1.textContent !== "") {
        let newStringNumber1 = (newScreenNumber1.textContent).slice(0,-1);
        document.getElementById("screen-number1").textContent = newStringNumber1;
    }
}

function cancelScreen(){
    document.getElementById("screen-number1").textContent = "";
    document.getElementById("screen-number2").textContent = "";
    document.getElementById("screen-operation").textContent = "";
    number1 = null;
    number2 = null;
    operation = null;
}

function saveArguments(event){
    let printOperatio = (event.target.textContent)
    document.getElementById("screen-operation").textContent += printOperatio
    operation = (newScreenOperatio.textContent).trim();
    operation = operation.replaceAll(' ', '')
}

function calc(){
    console.log(`number1: ${number1}`)   
    console.log(`operatio: ${operation}`)
    console.log(`number2: ${number2}`)
    let result;
    switch(operation){
        case "+":
            result = number1 + number2;
            break;
        case "-":
            result = number1 - number2;
            break;
        case "×":
            result = number1 * number2;
            break;
        case "÷":
            console.log(number2)
            result = number1 / number2;
            break;
    }
    if (result === Infinity || result === -Infinity){
        result = "Ошибка";
    }
    document.getElementById("screen-number1").textContent = result;
    document.getElementById("screen-number2").textContent = "";
    document.getElementById("screen-operation").textContent = "";
    number1 = result;
    number2 = null;
    operation = null;
}

larr.addEventListener("click", editScreen)
cancel.addEventListener("click", cancelScreen)
add.addEventListener("click", saveArguments)
subtract.addEventListener("click", saveArguments)
multi.addEventListener("click", saveArguments)
divide.addEventListener("click", saveArguments)
result.addEventListener("click", calc)
