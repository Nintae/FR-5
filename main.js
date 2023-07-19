//	Задача:
// Создайте функцию которая создает независимые счетчики Counter.
// При вызове счетчик увеличивает внутреннее значение на 1 и возвращает счет.

function createCounter() {
	let counter = 1;
	return () => counter++;
}

let counterA = createCounter();
let counterB = createCounter();

console.log(counterA()); // 1
console.log(counterA()); // 2
console.log(counterA()); // 3

console.log(counterB()); // 1