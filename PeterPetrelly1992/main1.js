const result = document.getElementById("resultId");
const showResult = document.getElementById("showResult")
let number1 = document.getElementById("number1");
let number2 = document.getElementById("number2");
let operation = document.getElementById("operations")


function calc(operations, a, b){
    let numberOne = Number(a.value);
    let numberTwo = Number(b.value);
    let operator = operations.value
    console.log(operator)
    console.log(numberOne)
    console.log(numberTwo)
    let result;
    switch(operation){
        case "add":
            result = numberOne + numberTwo;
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

result.addEventListener("click", calc(operation, number1, number2))
