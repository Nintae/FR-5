const button = document.getElementById('equals');
let value1;
let value2;
let sign;

function buttonClick() {
  value1 = +document.getElementById('firstValue').value;
  value2 = +document.getElementById('secondValue').value;
  sign = document.getElementById('select').value;

  if (value1 === "" || value2 === "") {
    alert("введите все числа")
    return
  } else if (isNaN(value1) || isNaN(value2)) {
    alert("введите корректное значение")
    return
  } else if (sign === '/' && value2 === 0) {
    alert("на 0 делить нельзя")
    return
  }

  let result;
  function calc(value1, value2, sign) {
    switch (sign) {
      case '+':
        result = value1 + value2
        console.log(result)
      break;
      case '*':
        result = value1 * value2
      break;
      case '-':
        result = value1 - value2
      break;
      case '/':
        result = value1 / value2
      break;
      default:
        'enter the correct value';
    }
  }
  calc(value1, value2, sign)
  document.getElementById('result').textContent = result;


  const newDiv = document.createElement('div');
  const body = document.querySelector('body');
  newDiv.className = 'result-class'
  newDiv.textContent = result;
  newDiv.style.color = 'red';
  body.appendChild(newDiv)

  function deleteElementResult() {
    body.removeChild(newDiv)
  }
  newDiv.addEventListener('click', deleteElementResult);
  
  };

button.addEventListener('click', buttonClick)