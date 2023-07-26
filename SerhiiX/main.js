const button = document.getElementById('button');

const input1 = document.getElementById('firstNumber');
const input2 = document.getElementById('secondNumber');

const select = document.getElementById('select');

const calc = document.getElementById('calc');

function buttonClickEquals() {
  if (select.value == '+') {
    calc.textContent = +input1.value + +input2.value;
  } else if (select.value == '-') {
    calc.textContent = +input1.value - +input2.value;
  } else if (select.value == '*') {
    calc.textContent = +input1.value * +input2.value;
  } else if (select.value == '/') {
    calc.textContent = +input1.value / +input2.value;
  }

  if (input1.value === '') {
    alert('First number is empty');
    calc.textContent = 'Error';
  } else if (input2.value === '') {
    alert('Second number is empty');
    calc.textContent = 'Error';
  }
}

button.addEventListener('click', buttonClickEquals);
