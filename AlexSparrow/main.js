const operandOne = document.getElementById('operandOneId');
const operandTwo = document.getElementById('operandTwoId');
const operator = document.getElementById('selectId');
const calcResult = document.getElementById('resultId');
const value = document.getElementById('valueId').textContent;

const OPERATION = {
    ADD: 'add',
    MULTI: 'multi',
    SUBTRACT: 'subtract',
    DIVISION: 'division',
}

const ERROR_MESSAGE = 'Error operation';

function resultHandler() {
    let result;
    let operandOneValue = operandOne.value;
    let operandTwoValue = operandTwo.value;
    console.log(operandOneValue/operandTwoValue); // 0.75
    let operatorValue = operator.value;
    const isZero = (operandOneValue / operandTwoValue === Infinity) ? 'На ноль делить нельзя' : operandOneValue / operandOneValue;
    switch (operatorValue) {
      case OPERATION.ADD:
        result = operandOneValue + operandTwoValue;
        break;
      case OPERATION.MULTI:
        result = operandOneValue * operandTwoValue;
        break;
      case OPERATION.SUBTRACT:
        result = operandOneValue - operandTwoValue;
        break;
      case OPERATION.DIVISION:
        result = isZero; // 1
        break;
      default:
        result = ERROR_MESSAGE;
        break;
    };
    return document.getElementById('valueId').textContent = result;
  };

calcResult.addEventListener('click', resultHandler);
