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

function calc () {
    if (operation.value === OPERATIONS.DIVISION && secondNumber.value === "0") {
        endResult.textContent = ERRORS.ZERO_DIVISION;
    } else if (firstNumber.value === "" || secondNumber.value === "") {
        endResult.textContent = ERRORS.EMPTY_FIELD;
    } else {
        switch (operation.value) {
        case OPERATIONS.ADDITION:
            endResult.textContent = (
                +firstNumber.value + +secondNumber.value
            ).toFixed(3);
            break;
        case OPERATIONS.SUBTRACTION:
            endResult.textContent = (
                firstNumber.value - secondNumber.value
            ).toFixed(3);
            break;
        case OPERATIONS.MULTIPLICATION:
            endResult.textContent = (
                firstNumber.value * secondNumber.value
            ).toFixed(3);
            break;
        case OPERATIONS.DIVISION:
            endResult.textContent = (
                firstNumber.value / secondNumber.value
            ).toFixed(3);
            break
        }
    }  
}

resultButton.addEventListener('click', () => {
    calc();
});