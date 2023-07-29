import { MESSAGES, changeSign, changeInputOne, changeInputTwo,
        resultFunc} from "./app.js"
import { add, subtract, multiply, divide } from "./operations.js"

export function calc() {
    
  let sign = changeSign()
  let a = changeInputOne()
  let b = changeInputTwo()
  let res
  if (sign == 'add' && b != 'empty' && a != 'empty') {
    res = add();
    resultFunc(res);
  } else if (sign == 'subtract' && b != 'empty' && a != 'empty') {
    res = subtract()
    resultFunc(res);
  } else if (sign == 'multiply' && b != 'empty' && a != 'empty') {
    res = multiply()
    resultFunc(res);
  } else if (sign == 'divide' && b != 0 && b != 'empty' && a != 'empty') {
    res = divide()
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