'use strict';

const inputA = document.getElementById('inputA');
const inputB = document.getElementById('inputB');
const selectOperator = document.getElementById('selectOperator');
const equalButton = document.getElementById('equalButton');
const result = document.getElementById('result');
const allClearButton = document.getElementById('allClearButton');
const clearButton = document.getElementById('clearButton');
const memory = document.getElementById('memory');

let count = 0;
let newDiv;
let checkSolution;
equalButton.style.display = 'none';

clear();

inputA.addEventListener('input', () => {
	checkInput(inputA, inputB);
});

inputB.addEventListener('input', () => {
	checkInput(inputB, inputA);
});

selectOperator.addEventListener('change', () => {
	result.textContent = '';
})

allClearButton.addEventListener('click', () => {
	deleteAllDivs()
	clear();
	memory.textContent = ''
	count = 0;
})

clearButton.addEventListener('click', () => {
	clear();
})

equalButton.addEventListener('click', calc);

function clear() {
	inputA.value = '';
	inputB.value = '';
	result.textContent = '';
	equalButton.style.display = 'none';
}

function checkInput(arg1, arg2) {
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

function calc() {
	let numA = parseFloat(inputA.value);
	let numB = parseFloat(inputB.value);
	let operator = selectOperator.value;
	let calcResult;
	let calculation = new Function('numA', 'numB', `return numA ${operator} numB`);
	calcResult = calculation(numA, numB);
	memory.textContent = 'Результаты вычислений: ';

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
		if (checkSolution !== solution) {
			count++;
			newDiv = document.createElement('div');
			document.body.appendChild(newDiv);
			newDiv.id = count;
			document.getElementById(count).innerHTML = solution;
			checkSolution = solution;
			newDiv.addEventListener("click", function (event) {
				this.remove();
			});
		}
	}
}

function deleteAllDivs() {
	let divs = document.getElementsByTagName("div");
	let divsDelete = [];

	for (let i = 0; i < divs.length; i++) {
		let div = divs[i];

		if (div.tagName === "DIV" && parseInt(div.id) > 0) {
			divsDelete.push(div);
		}
	}

	for (let i = 0; i < divsDelete.length; i++) {
		divsDelete[i].remove();
	}
}