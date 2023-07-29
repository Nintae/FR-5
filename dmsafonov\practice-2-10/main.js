let selected = document.getElementById('select');
const equals = document.getElementById('equals');
let answer = document.getElementById('answer');

function calc() {
    let num1 = document.getElementById('num1').value;
    let num2 = document.getElementById('num2').value;
    if (selected.value == 'plus') {
        answer.textContent = +num1 + +num2;
    }
    else if (selected.value == 'minus') {
        answer.textContent = +num1 - +num2;
    }
    else if (selected.value == 'division') {
        answer.textContent = +num1 / +num2;
    }
    else if (selected.value == 'multiplication') {
        answer.textContent = +num1 * +num2;
    }
}
equals.addEventListener('click', calc);