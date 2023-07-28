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
    let result;

    switch (operator) {
        case 'add':
            result = firstOperand + secondOperand;
            result = numberOfDecimalPlaces(result);
            break;
        case 'sub':
            result = firstOperand - secondOperand;
            result = numberOfDecimalPlaces(result);
            break;
        case 'mult':
            result = firstOperand * secondOperand;
            result = numberOfDecimalPlaces(result);
            break;
        case 'div':
            if(secondOperand != 0) {
                result = numberOfDecimalPlaces(firstOperand / secondOperand);
            } else {
                result = 'error';
                alert('На 0 делить нельзя!');
            }
            break;
        default:
            break;
    }
    return result;
}

function numberOfDecimalPlaces(num) {
    const str = String(num);
    const indexPoint = str.indexOf('.');
    if (indexPoint != -1 && (str.length - indexPoint) > 5) {
        return num.toFixed(5);
    }
    return num;
}

function displayBlocksRes(result) {
    const container = document.querySelector('#container_results');
    const divRes = document.createElement('div');
    divRes.setAttribute('class', 'div_res');
    divRes.innerHTML = result.value;
    container.appendChild(divRes);

    divRes.addEventListener('click', () => divRes.remove());
}


