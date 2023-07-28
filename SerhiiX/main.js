const input1 = document.getElementById('firstNumber');
const input2 = document.getElementById('secondNumber');

const select = document.getElementById('select');

const result = document.getElementById('result');

function buttonClickEquals() {
  let numberOne = +input1.value;
  let numberTwo = +input2.value;
  let operand = select.value;
  let showResult;

  calc(numberOne, numberTwo, operand);
}

function calc(firstElement, secondElement, operation) {
  switch (operation) {
    case 'add':
      showResult = firstElement + secondElement;
      break;
    case 'minus':
      showResult = firstElement - secondElement;
      break;
    case 'multiply':
      showResult = firstElement * secondElement;
      break;
    case 'divide':
      showResult = firstElement / secondElement;
      break;
  }

  const newDiv = document.createElement('div');
  newDiv.textContent = showResult;
  document.body.appendChild(newDiv);
  newDiv.addEventListener('click', remove);

  function remove() {
    newDiv.remove();
  }
}
