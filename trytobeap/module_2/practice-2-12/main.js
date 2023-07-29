document.querySelector('button').onclick = btnEqualClick;

const ERRORS = {
  DIVIDEBYZERO: 'error: devide by zero',
  TYPESPROBLEMS: 'error: types problems'
}

function btnEqualClick() {
  let firstElem = Number(document.getElementById('first_elem').value);
  let secondElem = Number(document.getElementById('second_elem').value);
  let operator = document.getElementById('operators').value;
  let result = document.getElementById('result');

  function troubleChecking(firstElem, secondElem, operator) {
    if (secondElem == 0 && operator == '/') {
      result.style.color = 'red';
      result.innerHTML = ERRORS.DIVIDEBYZERO;
      return false;
    } else if (Number.isNaN(firstElem) || Number.isNaN(secondElem) || (!isFinite(firstElem)) || (!isFinite(secondElem))) {
      result.style.color = 'red';
      result.innerHTML = ERRORS.TYPESPROBLEMS;
      return false;
    } else {
      return true;
    }
  }

  function calc(firstElem, secondElem, operator) {
    let res;
    switch (operator) {
      case '+':
        res = firstElem + secondElem;
        return res;
      case '-':
        res = firstElem - secondElem;
        return res;
      case '*':
        res = firstElem * secondElem;
        return res;
      case '/':
        res = firstElem / secondElem;
        return res;
    }
  }

  let answer = calc(firstElem, secondElem, operator);
  if (troubleChecking(firstElem, secondElem, operator)) {
    result.style.color = 'black';
    result.value = answer;
    result.innerHTML = answer;
    addDivResult(answer);
  }

  function addDivResult(res) {
    let newDivCalculated = document.createElement('div');
    newDivCalculated.textContent = res;
    document.body.appendChild(newDivCalculated);

    newDivCalculated.addEventListener('click', () => {
      newDivCalculated.remove();
    });
  }

}

