const result = document.getElementById("resultId");
const showResult = document.getElementById("showResult")
let number1 = document.getElementById("number1");
let number2 = document.getElementById("number2");
let operation = document.getElementById("operations")

function calc(){
    number1 = Number(number1.value)
    number2 = Number(number2.value)
    operation = operation.value
    let result;
    switch(operation){
        case "add":
            result = number1 + number2;
            break;
        case "subtract":
            result = number1 - number2;
            break;
        case "multi":
            result = number1 * number2;
            break;
        case "division":
            console.log(number2)
            result = number1 / number2;
            break;
    }
    console.log("ответ: " + (showResult.textContent = result))
}

result.addEventListener("click", calc)