const buttonEqu = document.getElementById('equ');
buttonEqu.addEventListener('click', calc);

function calc() {
    const firstOperand = +document.getElementById('number1').value;
    const operator = document.getElementById('operators').value;
    const secondOperand = +document.getElementById('number2').value;
    const result = document.getElementById('result');

    switch (operator) {
        case 'add':
            result.value = firstOperand + secondOperand;
            break;
        case 'sub':
            result.value = firstOperand - secondOperand;
            break;
        case 'mult':
            result.value = firstOperand * secondOperand;
            break;
        case 'div':
            if(secondOperand != 0) {
                result.value = firstOperand / secondOperand;
            } else {
                result.value = 'error';
                alert('На 0 делить нельзя!');
            }
            break;
    }

}






