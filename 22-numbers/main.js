console.log(isFinite("asdaskda"))
console.log(isFinite("123"))
console.log(isFinite(0))
console.log(isFinite('124,4'))
console.log(isFinite(Infinity))
console.log(isFinite(-Infinity))
console.log(isFinite(undefined))

console.log(Number.isFinite('213'))




console.log(Number.isNaN("sadasd" / 2))
console.log(isNaN("sadasd" / 2))
console.log(isNaN(undefined))
console.log(isNaN({}))
console.log(isNaN(0 / 0))
console.log(Number.isNaN(0 / 0))

console.log(Number.isNaN('asdasd'))
console.log(Number.isNaN(undefined))
console.log(Number.isNaN(false))
console.log(Number.isNaN({}))





const randomNumber = () => console.log(Math.random());
const minNumber = (a, b) => console.log(Math.min(a, b));
const maxNumber = (a, b) => console.log(Math.max(a, b));
const powNumber = (a, b) => console.log(Math.pow(a, b))
const ceilNumber = (a) => console.log(Math.ceil(a))
const floorNumber = (a) => console.log(Math.floor(a))
const roundNumber = (a) => console.log(Math.round(a))
const truncNumber = (a) => console.log(Math.trunc(a))

randomNumber()
minNumber(5, 4)
maxNumber(5, 10)
powNumber(5, 5)
ceilNumber(5.4)
floorNumber(5.9)
roundNumber(5.5)
truncNumber(5.9)


console.log(5.44.toFixed(1))

console.log(`I have ${7.9e6} billion dollars`)

let pixels = '100.55px';
console.log(parseFloat(pixels))
console.log(parseInt(pixels))