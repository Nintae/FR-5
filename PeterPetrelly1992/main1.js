const number1 = document.getElementById("number1").value;
const number2 = document.getElementById("number2").value;
const result = document.getElementById("resultId").value;
console.log(number1)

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
        case "*":
            result = number1 * number2;
            break;
        case "/":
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

function showResult(){
    console.log("number1:" + number1);
    console.log("number2:" + number2);
}

result.addEventListener("click", showResult)