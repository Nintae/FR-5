let ERRORS = {
    EMPTY_INPUT: 'Input field is empty',
    ZERO_DIVISION: 'You can`t divide by zero',
}

let buttonNode = document.querySelector('.button');
let leftInputNode = document.querySelector('.input-left');
let rightInputNode = document.querySelector('.input-right');
let selectNode = document.getElementById('select');
let answerNode = document.querySelector('.answer');
let errorNode = document.querySelector('.error');
let bottomContainerNode = document.querySelector('.container-bottom');

function calculate() {
    let leftInputVal = leftInputNode.value;
    let rightInputVal = rightInputNode.value;
    let symbol = selectNode.value;
    try {
        if (leftInputVal == '' || rightInputVal == '') throw new Error(ERRORS.EMPTY_INPUT);
        if (symbol == '/' && rightInputVal === '0') throw new Error(ERRORS.ZERO_DIVISION);

        let answer = result(+leftInputVal, +rightInputVal, symbol);
        answerNode.innerText = answer;

        addResult(answer);

    } catch(error) {
        errorNode.classList.add('active');
        errorNode.innerText = error;
        setTimeout(() => {
            errorNode.classList.remove('active');
            errorNode.innerText = '';
        },4000);
    }
}

function result(leftVal, rightVal, symbol) {
    switch (symbol) {
        case '+':
            return leftVal + rightVal;
        case '-':
            return leftVal - rightVal;
        case '*':
            return leftVal * rightVal;
        case '/':
            let answ = leftVal / rightVal;
            if (answ % 1 != 0) {
                answ = answ.toFixed(1);
            } 
            return answ;
    }
}


function addResult(result) {
    let elem = document.createElement('div');
    elem.innerText = result;
    elem.classList.add('history');

    elem.addEventListener('click', () => elem.remove())
    bottomContainerNode.insertAdjacentElement('beforeend', elem);
}

buttonNode.addEventListener('click', calculate);