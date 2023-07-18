function createCounter() {
  let count = 0;

  return function () {
    return count++;
  };
}

let counterB = createCounter();
let counterA = createCounter();

console.log(counterB());
console.log(counterB());
console.log(counterB());
console.log(counterB());
console.log(counterB());

console.log(counterA());
console.log(counterA());
console.log(counterA());
console.log(counterA());
