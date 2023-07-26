const button = document.getElementById('calcButton');

function calculating() {
    const firstNumber = +document.getElementById('firstNumber').value
    const secondNumber = +document.getElementById('secondNumber').value
    const operator = document.getElementById('operator').value
    let res;
    switch(operator) {
        case '+':
            res = firstNumber + secondNumber; 
            break;
        case '-':
            res =  firstNumber - secondNumber;
            break;
        case '/':
            if(secondNumber != 0){            
                res = firstNumber / secondNumber; 
                break;
            } else {
                alert('На ноль делить нелья');
                return;
            }
        case '*':
            res = firstNumber * secondNumber;
            break;
    }
    const result = document.getElementById('result');
    result.innerText = res;
}

button.addEventListener('click', calculating);