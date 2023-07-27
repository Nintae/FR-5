const result = document.getElementById("resultId");
const showResult = document.getElementById("showResult")
let number1 = document.getElementById("number1");
let number2 = document.getElementById("number2");
let operation = document.getElementById("operations")

result.addEventListener("click", handleClickFunction)

function handleClickFunction(){
    let numberOne = Number(number1.value);
    let numberTwo = Number(number2.value);
    let operator = operation.value
    let result = null;
<<<<<<< HEAD

    calc(numberOne, numberTwo, operator, result)
=======
    
    calc(numberOne, numberTwo, operator)
>>>>>>> 30a6f1a6a27f3618d5ec68addb695cb19a2aa093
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
}

function showResults(result){
    console.log("ответ: " + (showResult.textContent = result))
<<<<<<< HEAD
}
=======
}
>>>>>>> 30a6f1a6a27f3618d5ec68addb695cb19a2aa093
