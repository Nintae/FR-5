let selected = document.getElementById('select');
const plus = document.querySelector('#plus');
const minus = document.querySelector('#minus');
const division = document.querySelector('#division');
const multiplication = document.querySelector('#multiplication');
const equals = document.getElementById('equals');
let answer = document.getElementById('answer');
const operation = document.querySelector('#operation');

function calc() {
    let num1 = document.getElementById('num1').value;
    let num2 = document.getElementById('num2').value;
    let sign = selected.value;
    if (num1 === '' || num2 === '') {
        answer.textContent = 'Введите данные во все окна';
    } else {
        switch (sign) {
            case 'plus':
                answer.textContent = +num1 + +num2;
                sign = plus.textContent;
                break;
            case 'minus':
                answer.textContent = +num1 - +num2;
                sign = minus.textContent;
                break;
            case 'division':
                answer.textContent = +num1 / +num2;
                sign = division.textContent;
                break;
            case 'multiplication':
                answer.textContent = +num1 * +num2;
                sign = multiplication.textContent;
                break
        }
        return [answer.textContent, num1, num2, sign]
    }
}

function createOperation() {
    let [answer, num1, num2, sign] = calc();
    const newElement = document.createElement('p');
    newElement.classList.add('historyOperation');
    newElement.textContent = `${num1} ${sign} ${num2} = ${answer}`
    operation.appendChild(newElement);
    newElement.addEventListener('click', () => {
        newElement.remove();
    })
}

equals.addEventListener('click', calc);
equals.addEventListener('click', createOperation);