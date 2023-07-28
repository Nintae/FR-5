const buttonEqu = document.getElementById('equ');
buttonEqu.addEventListener('click', calc);

function calc() {
    const firstOperand = +document.getElementById('number1').value;
    const operator = document.getElementById('operators').value;
    const secondOperand = +document.getElementById('number2').value;
    const resultShow = document.getElementById('result');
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
                result = (firstOperand / secondOperand).toFixed(3);
            } else {
                result = 'error';
                alert('На 0 делить нельзя!');
            }
            break;
        default:
            break;
    }
    
    resultShow.textContent = result;
}

function numberOfDecimalPlaces(num) {
    const str = String(num);
    const indexPoint = str.indexOf('.');
    if (indexPoint != -1 && (str.length - indexPoint) > 5) {
        return num.toFixed(5);
    }
    return num;
}






