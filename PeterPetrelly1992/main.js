import {a,b} from "./modulVariables.js"
import { multi, divide} from "./modulFunctions.js";

console.log(multi(a,b))
console.log(divide(a,b))

const result = document.getElementById("resultId");
const showResult = document.getElementById("showResult")
const number1 = document.getElementById("number1");
const number2 = document.getElementById("number2");
const operation = document.getElementById("operations")
const wrapper = document.querySelector(".wrapper")
const lastResult = document.querySelector(".last-result")
const appendResult = document.querySelector(".append-result")

result.addEventListener("click", handleClickFunction)

function handleClickFunction(){
    let numberOne = Number(number1.value);
    let numberTwo = Number(number2.value);
    let operator = operation.value
    let result = null;

    calc(numberOne, numberTwo, operator, result)
}

function calc(firstValue, secondValue, operation, result){
    switch(operation){
        case "add":
            result = firstValue + secondValue;
            console.log(result)
            break;
        case "subtract":
            result = firstValue - secondValue;
            break;
        case "multi":
            result = firstValue * secondValue;
            break;
        case "division":
            result = firstValue / secondValue;
            break;
    }
    showResults(result)
    createElement(result)
    showResult.textContent = ""
}

function showResults(result){
    console.log("ответ: " + (showResult.textContent = result))
}

function createElement(result){
    const newDiv = document.createElement("div");
    newDiv.className = "last-result"
    newDiv.textContent = result
    appendElement(newDiv)
}

function appendElement(element){
    appendResult.insertAdjacentElement("afterBegin", element)
    element.addEventListener("click", showTarget)
}

function deleteElement(element){
    element.remove();
}

function showTarget(event){
   event.target.remove()
}

lastResult.addEventListener("click", showTarget)



