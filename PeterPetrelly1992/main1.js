const result = document.getElementById("resultId");
const showResult = document.getElementById("showResult")
let number1 = document.getElementById("number1");
let number2 = document.getElementById("number2");
let operation = document.getElementById("operations")

result.addEventListener("click", handleClickFunction)

function handleClickFunction(){
    calc(number1, number2, operation)
}

function calc(firstValue, secondValue, operation){
    let numberOne = Number(firstValue.value);
    let numberTwo = Number(secondValue.value);
    let operator = operation.value
    console.log(operator)
    let result;
    switch(operator){
        case "add":
            console.log(numberOne)
            console.log(numberTwo)
            result = numberOne + numberTwo;
            console.log(result)
            break;
        case "subtract":
            result = numberOne - numberTwo;
            break;
        case "multi":
            result = numberOne * numberTwo;
            break;
        case "division":
            result = numberOne / numberTwo;
            break;
    }
    console.log("ответ: " + (showResult.textContent = result))
}
