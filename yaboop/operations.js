import { operation, firstNumber, secondNumber, endResult } from './operators.js';
import { OPERATIONS, ERRORS } from './main.js';

export function calc() {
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