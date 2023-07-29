let firstNumber = document.getElementById('firstNumber')
let secondNumber = document.getElementById('secondNumber')
let result = document.getElementById('calculatorResult')
let equally = document.getElementById('equally')
let operation = document.getElementById('mathOpperation')
import { calc } from "./calc.js"
let resultNumber
let calcHistory = document.querySelector('.calculator-results')

function calcResult() {
    let numberOne = Number(firstNumber.value)
    let numberTwo = Number(secondNumber.value)
    let action = operation.value
    
    resultNumber = calc(numberOne, numberTwo, action)
    result.textContent = resultNumber
    addCalcHistoryNumber()
}

function addCalcHistoryNumber() {
    let newDiv = document.createElement('div')
    newDiv.className = 'calculator-results-number'
    calcHistory.appendChild(newDiv)
    newDiv.textContent = resultNumber
    newDiv.onclick = function () {
        calcHistory.removeChild(newDiv)
    }
}

equally.addEventListener('click', calcResult)

let changeColorButton = document.getElementById('changeColorButton')
let color = changeColorButton.getAttribute('data-color')
let body = document.body
let randomColorButton = document.querySelector('.randomcolorbutton')
let colors = ['black','white', 'red', 'blue', 'antiquewhite', 'rgb(100, 60, 0)', 'green', 'yellow', 'orange']
let randomColorsIndex

function changeColor() {
    body.style.backgroundColor = color
}

function randomColor() {
    return Math.floor(Math.random() * 10)
}

function randomColorStart() {
    setInterval( function () {
        randomColorsIndex = randomColor()
        body.style.backgroundColor = `${colors[randomColorsIndex]}`
        console.log(body.style.backgroundColor)
    }, 2000)
}

randomColorButton.addEventListener('click', randomColorStart)
changeColorButton.addEventListener('click', changeColor)