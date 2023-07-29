'use strict';
import {
	clear,
	checkInput,
	calc
} from './module.js';

export const inputA = document.getElementById('inputA');
export const inputB = document.getElementById('inputB');
export const selectOperator = document.getElementById('selectOperator');
export const equalButton = document.getElementById('equalButton');
export const result = document.getElementById('result');
const clearButton = document.getElementById('clearButton');
const memory = document.getElementById('memory');

equalButton.style.display = 'none';
memory.textContent = 'Результаты вычислений:';

clear()

inputA.addEventListener('input', () => {
	checkInput(inputA, inputB);
});

inputB.addEventListener('input', () => {
	checkInput(inputB, inputA);
});

selectOperator.addEventListener('change', () => {
	result.textContent = '';
})

clearButton.addEventListener('click', () => {
	clear();
})

equalButton.addEventListener('click', calc);