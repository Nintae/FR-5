// Создайте функцию которая создает независимые счетчики Counter.
// При вызове счетчик увеличивает внутреннее значение на 1 и возвращает счет.

function createCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  }
}

let counterA = createCounter();
let counterB = createCounter();

console.log(counterA()); // 1
console.log(counterA()); // 2
console.log(counterA()); // 3

console.log(counterB()); // 1