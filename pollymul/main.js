import {add, multi, substract, division} from './operations.js';

const buttonEqu = document.getElementById('equ');
buttonEqu.addEventListener('click', buttonClickHandler);

function buttonClickHandler() {
    const firstOperand = +document.getElementById('number1').value;
    const operator = document.getElementById('operators').value;
    const secondOperand = +document.getElementById('number2').value;
    const resultShow = document.getElementById('result');
    
    resultShow.textContent = calc(firstOperand, secondOperand, operator);
    displayBlocksRes(resultShow);
}

function calc(firstOperand, secondOperand, operator) {
    switch (operator) {
        case 'add':
            return add(firstOperand, secondOperand);
        case 'sub':
            return substract(firstOperand, secondOperand);
        case 'mult':
            return multi(firstOperand, secondOperand);
        case 'div':
            return division(firstOperand, secondOperand);
        default:
            alert('error');
            break;
    }
}

function displayBlocksRes(result) {
    const container = document.querySelector('#container_results');
    const divRes = document.createElement('div');
    divRes.setAttribute('class', 'div_res');
    divRes.innerHTML = result.value;
    container.appendChild(divRes);

    divRes.addEventListener('click', () => divRes.remove());
}