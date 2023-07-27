const button = document.getElementById('equals');

function buttonClick() {
  const value1 = +document.getElementById('firstValue').value;
  const value2 = +document.getElementById('secondValue').value;
  const sign = document.getElementById('select').value;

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
  switch (sign) {
    case '+':
      result = value1 + value2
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

  document.getElementById('result').textContent = result;
};

button.addEventListener('click', buttonClick)


