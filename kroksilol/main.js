import { add, subtract, multiply, divide } from './module.js';

const button = document.getElementById('equal');
const var1Input = document.getElementById('var1');
const var2Input = document.getElementById('var2');
const select = document.getElementById('select');
const result = document.getElementById('result');

const isNumber = (value) => {
  return !isNaN(value) && value.trim() !== '';
};

const calculate = (num1, num2, operator) => {
  let res;
  switch (operator) {
    case '+':
      res = add (num1,num2);
      break;
    case '-':
      res = subtract(num1,num2);
      break;
    case '*':
      res = multiply(num1,num2);
      break;
    case '/':
      if (num2 !== 0) {
        res = divide(num1,num2);
      } else {
        alert('На ноль делить нельзя');
        return;
      }
      break;
    default:
      alert('Выберите оператор');
      return;
  }
  result.innerText = res;

  const divResults = document.createElement('div');
  divResults.textContent = res;

  divResults.style.padding = '10px';
  divResults.style.marginTop = '10px';
  divResults.style.backgroundColor = 'lightgray';
  divResults.style.borderRadius = '5px';
  divResults.style.cursor = 'pointer';
  divResults.style.width = '200px';

  divResults.addEventListener('click', () => {
    document.body.removeChild(divResults);
  });
  document.body.appendChild(divResults);
};

const onEqualButtonClick = () => {
  const var1 = var1Input.value.trim();
  const var2 = var2Input.value.trim();

  if (!isNumber(var1) || !isNumber(var2)) {
    alert('Введите числа в поля');
    return;
  }

  const num1 = +var1;
  const num2 = +var2;

  const operator = select.value;

  calculate(num1, num2, operator);
};

button.addEventListener('click', onEqualButtonClick);
console.log(add(5, 3)); // 8
console.log(subtract(10, 7)); // 3