const inputA = document.getElementById('inputA');
const inputB = document.getElementById('inputB');
const selectOperator = document.getElementById('selectOperator');
const equalButton = document.getElementById('equalButton');
const result = document.getElementById('result');
const memory = document.getElementById('memory');
const allClearButton = document.getElementById('allClearButton');
const clearButton = document.getElementById('clearButton');

let memoryResult = [];
let count = 1;

function calc() {
    let numA = parseFloat(inputA.value);
    let numB = parseFloat(inputB.value);
    let operator = selectOperator.value;
    let calcResult;
    let calculation = new Function('numA', 'numB', `return numA ${operator} numB`);
    calcResult = calculation(numA, numB);

    if (!isFinite(calcResult) || isNaN(calcResult)) {
        result.style.color = 'red';
        result.textContent = numB === 0 ? 'Ошибка! Делить на ноль нельзя!' : 'Ошибка! Введите корректное значение!';
    } else {
        let solution = inputA.value + ' ' + operator + ' ' + inputB.value + ' = ' + calcResult;
        result.style.color = 'black';
        result.textContent = calcResult;
        memoryResult.push(count++ + ') ' + solution, '<br>');
        memory.innerHTML = memoryResult.join('');
    }
}

inputA.addEventListener('change', () => {
    result.textContent = '';
});

inputB.addEventListener('change', () => {
    result.textContent = '';
});

selectOperator.addEventListener('change', () => {
    result.textContent = '';
})

allClearButton.addEventListener('click', () => {
    inputA.value = '';
    inputB.value = '';
    result.textContent = '';
    memoryResult = [];
    memory.innerHTML = '';
    count = 1;
})

clearButton.addEventListener('click', () => {
    inputA.value = '';
    inputB.value = '';
    result.textContent = '';
})

equalButton.addEventListener('click', calc);