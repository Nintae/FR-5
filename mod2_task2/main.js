function creatCounter() {
	let count = 0;
	return function increaseCounter() {
		return count++;
	}
}

let counterA = creatCounter();
let counterB = creatCounter();
console.log(counterA);
console.log(counterA);

console.log(`counterA   ${counterA()}`);// 0 
console.log(`counterA   ${counterA()}`); // 1
console.log(`counterA   ${counterA()}`); // 2

console.log(`counterB   ${counterB()}`); // 0
console.log(`counterB   ${counterB()}`); // 1
console.log(`counterB   ${counterB()}`); // 2




