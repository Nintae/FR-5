document.querySelector('button').onclick = btnClick;

const ERRORS = {
  DIVIDEBYZERO: 'error: devide by zero',
  TYPESPROBLEMS: 'error: types problems'
}

function btnClick() {
  let firstElem = Number(document.getElementById('first_elem').value);
  let secondElem = Number(document.getElementById('second_elem').value);
  let operator = document.getElementById('operators').value;
  let result = document.getElementById('result');
  let devideByZeroChecker = false;

  switch (operator) {
    case '+':
      result.value = firstElem + secondElem;
      result.innerHTML = firstElem + secondElem;
      break;
    case '-':
      result.value = firstElem - secondElem;
      result.innerHTML = firstElem - secondElem;
      break;
    case '*':
      result.value = firstElem * secondElem;
      result.innerHTML = firstElem * secondElem;
      break;
    case '/':
      if (secondElem == 0) {
        devideByZeroChecker = true;
      }
      result.value = firstElem / secondElem;
      result.innerHTML = firstElem / secondElem;
      break;
  }

    (function troubleChecking() {
      if (Number.isNaN(result.value) && devideByZeroChecker == true) {
        result.innerHTML = ERRORS.DIVIDEBYZERO;
      } else if (Number.isNaN(firstElem) || Number.isNaN(secondElem)) {
        result.innerHTML = ERRORS.TYPESPROBLEMS;
      }
    })();
}