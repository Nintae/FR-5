
const inputOne = document.getElementById('inputOne');
const inputTwo = document.getElementById('inputTwo');

const add = document.getElementById('add');
const subtract = document.getElementById('subtract');
const multiply = document.getElementById('multiply');
const divide = document.getElementById('divide');

const signs = document.getElementById('signs');
const equal = document.getElementById('equal');
const result = document.getElementById('result');

const MESSAGES = {
  ERROR: 'Error...',
  ERROR_EMPTY: 'Error: input is empty'
}

inputOne.addEventListener('input', changeInputOne)
inputTwo.addEventListener('input', changeInputTwo)
signs.addEventListener('change', changeSign)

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


function calc() {
  sign = changeSign()

  if (sign === 'add' && changeInputTwo() != 'empty' && changeInputOne() != 'empty') {
    let res = changeInputOne() + changeInputTwo()
    result.textContent = res
    console.log(res)
  } else if (sign === 'subtract' && changeInputTwo() != 'empty' && changeInputOne() != 'empty') {
    let res = changeInputOne() - changeInputTwo()
    result.textContent = res
    console.log(res)
  } else if (sign === 'multiply' && changeInputTwo() != 'empty' && changeInputOne() != 'empty') {
    let res = changeInputOne() * changeInputTwo()
    result.textContent = res
    console.log(res)
  } else if (sign === 'divide' && changeInputTwo() != 0 && changeInputTwo() != 'empty' && changeInputOne() != 'empty') {
    let res = changeInputOne() / changeInputTwo()
    result.textContent = res
    console.log(res)
  } else if(changeInputOne() == 'empty' || changeInputTwo() == 'empty') {
    alert(MESSAGES.ERROR_EMPTY)
    console.log(MESSAGES.ERROR_EMPTY)
  } else {
    alert(MESSAGES.ERROR)
    console.log(MESSAGES.ERROR)
  }
}
