'use strict';
import {
	equalButton,
	inputA,
	inputB,
	selectOperator,
	result,
} from './main.js';
export let count = 0;
export let newDiv;
export let checkSolution;
export function clear() {
	inputA.value = '';
	inputB.value = '';
	result.textContent = '';
	equalButton.style.display = 'none';
}

export function checkInput(arg1, arg2) {
	if (!arg1.value) {
		result.style.color = 'red';
		result.textContent = 'Введите число!';
	}
	if (arg1.value === '' || arg2.value === '' || !arg1.value || !arg2.value) {
		equalButton.style.display = 'none';
	} else {
		equalButton.style.display = 'inline';
		result.textContent = '';
	}
}

export function calc() {
	let numA = parseFloat(inputA.value);
	let numB = parseFloat(inputB.value);
	let operator = selectOperator.value;
	let calcResult;
	let calculation = new Function('numA', 'numB', `return numA ${operator} numB`);
	calcResult = calculation(numA, numB);

	inputA.value = numA;
	inputB.value = numB;

	if (numB === 0 && selectOperator.value === '/') {
		result.style.color = 'red';
		result.textContent = 'Ошибка! Делить на ноль нельзя!';
	} else {
		let solution = `${numA} ${operator} ${numB} = ${calcResult}`;
		solution = solution.replace('*', 'x').replace('/', ':');
		solution = solution.replace(',', '.').replace(',', '.');
		result.style.color = 'black';
		result.textContent = calcResult;
		count++;
		if (checkSolution !== solution) {
			newDiv = document.createElement('div');
			document.body.appendChild(newDiv);
			newDiv.id = String(count);
			newDiv.innerHTML = solution;
			checkSolution = solution;
			newDiv.addEventListener("click", function (event) {
				this.remove();
			});
		}
	}
}