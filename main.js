const inputA = document.getElementById('inputA');
const inputB = document.getElementById('inputB');
const selectOperator = document.getElementById('selectOperator');
const equalButton = document.getElementById('equalButton');
const result = document.getElementById('result');

function calc() {
    let numA = parseFloat(inputA.value);
    let numB = parseFloat(inputB.value);
    let operator = selectOperator.value;
    let calcResult;
    let calculation = new Function('numA', 'numB', `return numA ${operator} numB`);

    calcResult = calculation(numA, numB);

    if (!isFinite(calcResult) || isNaN(calcResult)) {
        result.style.color = 'red';
        result.textContent = 'Ошибка! Введите корректное значение!';

    } else {
        result.style.color = 'black';
        result.textContent = calcResult;
    }
}

equalButton.addEventListener('click', calc);