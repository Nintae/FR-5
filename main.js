const button = document.getElementById('equals');

function buttonClick() {
  const value1 = +document.getElementById('firstValue').value;
  const value2 = +document.getElementById('secondValue').value;
  const sign = document.getElementById('select').value;

  if (value1 == "" || value2 == "") {
    alert("введите все числа")
    return
  } else if (isNaN(value1) || isNaN(value2)) {
    alert("введите корректное значение")
    return
  }

  let result;
  if (sign == '+') {
    result = value1 + value2;
  } else if (sign == '-') {
    result = value1 - value2;
  } else if (sign == '*') {
    result = value1 * value2;
  } else if (sign == '/') {
    result = value1 / value2;
  }

  document.getElementById('result').textContent = result;
};

button.addEventListener('click', buttonClick)


