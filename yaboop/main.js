import { calc } from './operations.js';
import { resultButton } from './operators.js';

export const OPERATIONS = {
    ADDITION: 'addition',
    SUBTRACTION: 'subtraction',
    MULTIPLICATION: 'multiplication',
    DIVISION: 'division',
}

export const ERRORS = {
    EMPTY_FIELD: 'Enter the number',
    ZERO_DIVISION: 'Division by zero',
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