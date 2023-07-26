const inputA = document.getElementById('inputA');
const inputB = document.getElementById('inputB');
const selectOperator = document.getElementById('selectOperator');
const equalButton = document.getElementById('equalButton');
const result = document.getElementById('result');
const memory = document.getElementById('memory');
const allClearButton = document.getElementById('allClearButton');
const clearButton = document.getElementById('clearButton');

let memoryResult = [];
let count = 0;
equalButton.style.display = 'none';

function calc() {
    let numA = parseFloat(inputA.value);
    let numB = parseFloat(inputB.value);
    let operator = selectOperator.value;
    let calcResult;
    let calculation = new Function('numA', 'numB', `return numA ${operator} numB`);
    calcResult = calculation(numA, numB);

    if (numB === 0) {
        result.style.color = 'red';
        result.textContent = 'Ошибка! Делить на ноль нельзя!';
    } else {
        let solution = `${inputA.value} ${operator} ${inputB.value} = ${calcResult}`;
        result.style.color = 'black';
        result.textContent = calcResult;
        memoryResult.push(`${++count}) ${solution}<br>`);
        memory.innerHTML = memoryResult.join('');
    }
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
    inputA.value = '';
    inputB.value = '';
    result.textContent = '';
    equalButton.style.display = 'none';
    memoryResult = [];
    memory.innerHTML = '';
    count = 0;
})

clearButton.addEventListener('click', () => {
    inputA.value = '';
    inputB.value = '';
    result.textContent = '';
    equalButton.style.display = 'none';
})

equalButton.addEventListener('click', calc);