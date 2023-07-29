import { calc } from "./app_module.js";
  
const inputOne = document.getElementById('inputOne');
const inputTwo = document.getElementById('inputTwo');

const signs = document.getElementById('signs');
const equal = document.getElementById('equal');
const result = document.getElementById('result');

const history = document.querySelector('.history')

export const MESSAGES = {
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
      // newDiv.remove();
    })
  }
}

export function changeSign() {
  let sign = signs.value;
  // console.log(sign)
  return sign
}

export function changeInputOne() {
  let val1 = inputOne.value
  if (val1 === '') {
    return val1 = 'empty'
  }
  // console.log(val1)
  return Number(val1)
}
export function changeInputTwo() {
  let val2 = inputTwo.value
  if (val2 === '') {
    return val2 = 'empty'
  }
  // console.log(val2)
  return Number(val2)
}

export let resultFunc = (res) => {
  result.textContent = res
  addHistory(res);
  console.log(res)
}