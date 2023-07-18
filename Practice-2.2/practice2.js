function createCounter() {
  let count = 0;
  return function countPlus() {
    count++;
    return count;
  }
}

let counterA = createCounter();

console.log(counterA());
console.log(counterA());