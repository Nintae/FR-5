const OPERATIONS = {
    ADDITION: 'addition',
    SUBTRACTION: 'subtraction',
    MULTIPLICATION: 'multiplication',
    DIVISION: 'division',
}

const ERRORS = {
    EMPTY_FIELD: 'Enter the number',
    ZERO_DIVISION: 'Division by zero',
}

let operation = document.querySelector('.operation');
let firstNumber = document.querySelector('.first_number');
let secondNumber = document.querySelector('.second_number');
let resultButton = document.querySelector('.result_button');
let endResult = document.querySelector('.end_result');

function calc() {
    let result;
    let a = +firstNumber.value;
    let b = +secondNumber.value;
    let operator = operation.value;

    if (operator === OPERATIONS.DIVISION && secondNumber.value === "0") {
        alert(ERRORS.ZERO_DIVISION);
    } else if (firstNumber.value === "" || secondNumber.value === "") {
        alert(ERRORS.EMPTY_FIELD); 
    } else {
        switch (operator) {
            case OPERATIONS.ADDITION:
                result = a + b;
                break;

            case OPERATIONS.SUBTRACTION:
                result = a - b;
                break;

            case OPERATIONS.MULTIPLICATION:
                result = a * b;
                break;

            case OPERATIONS.DIVISION:
                result = a / b;
                break;
            }
            endResult.textContent = result;
            return result;
        }
    }

function calcResults() {
    const newDiv = document.createElement('div');
    newDiv.textContent = calc();
    document.body.appendChild(newDiv);
    newDiv.addEventListener('click', () => newDiv.remove());
}

resultButton.addEventListener('click', () => {
    calc();
    calcResults()
});