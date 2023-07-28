document.addEventListener('DOMContentLoaded', function () {
  
  const inputOne = document.getElementById('inputOne');
  const inputTwo = document.getElementById('inputTwo');

  const signs = document.getElementById('signs');
  const equal = document.getElementById('equal');
  const result = document.getElementById('result');

  const history = document.querySelector('.history')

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

  const addHistory = (res) => {
    if (res != undefined) {
      const newDiv = document.createElement('div')
      newDiv.textContent = res;
      history.insertAdjacentElement('beforeend', newDiv)
      newDiv.addEventListener('click', function () {
        history.removeChild(newDiv);
      })
    }
  }
  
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
    addHistory(res);
    console.log(res)
  }

  function calc() {
    
    sign = changeSign()
    let a = changeInputOne()
    let b = changeInputTwo()
    let res
    if (sign == 'add' && b != 'empty' && a != 'empty') {
      res = a + b
      resultFunc(res);
    } else if (sign == 'subtract' && b != 'empty' && a != 'empty') {
      res = a - b
      resultFunc(res);
    } else if (sign == 'multiply' && b != 'empty' && a != 'empty') {
      res = a * b
      resultFunc(res);
    } else if (sign == 'divide' && b != 0 && b != 'empty' && a != 'empty') {
      res = a / b
      resultFunc(res);
    } else if(a == 'empty' || b == 'empty') {
      result.textContent = '...'
      alert(MESSAGES.ERROR_EMPTY)
      console.log(MESSAGES.ERROR_EMPTY)
    } else {
      result.textContent = '...'
      alert(MESSAGES.ERROR)
      console.log(MESSAGES.ERROR)
    }
    return res
  }

});
