
const inputOne = document.getElementById('inputOne');
const inputTwo = document.getElementById('inputTwo');

const signs = document.getElementById('signs');
const equal = document.getElementById('equal');
const result = document.getElementById('result');

const MESSAGES = {
  ERROR: 'Error...',
  ERROR_EMPTY: 'Error: input is empty'
}

// inputOne.addEventListener('input', changeInputOne)
// inputTwo.addEventListener('input', changeInputTwo)
// signs.addEventListener('change', changeSign)

equal.addEventListener('click', function () {
  calc();
})

function changeSign() {
  let sign = signs.value;
  return sign
}

function changeInputOne() {
  let val1 = inputOne.value
  if (val1 === '') {
    return val1 = 'empty'
  }
  return Number(val1)
}
function changeInputTwo() {
  let val2 = inputTwo.value
  if (val2 === '') {
    return val2 = 'empty'
  }
  return Number(val2)
}

resultFunc = (res) => {
  result.textContent = res
  console.log(res)
}

function calc() {
  sign = changeSign()
  let a = changeInputOne()
  let b = changeInputTwo()

  if (sign == 'add' && b != 'empty' && a != 'empty') {
    let res = a + b
    resultFunc(res);
  } else if (sign == 'subtract' && b != 'empty' && a != 'empty') {
    let res = a - b
    resultFunc(res);
  } else if (sign == 'multiply' && b != 'empty' && a != 'empty') {
    let res = a * b
    resultFunc(res);
  } else if (sign == 'divide' && b != 0 && b != 'empty' && a != 'empty') {
    let res = a / b
    resultFunc(res);
  } else if(a == 'empty' || b == 'empty') {
    alert(MESSAGES.ERROR_EMPTY)
    console.log(MESSAGES.ERROR_EMPTY)
  } else {
    alert(MESSAGES.ERROR)
    console.log(MESSAGES.ERROR)
  }
}