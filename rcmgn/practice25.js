arrNum = [1, 11, -2, 3, -10, 4]

function printNum(num) {
  console.log(`Number is ${num}`)
}


arrNum.forEach(printNum);

strArr = ['cat', 'dog', 'elephant', 'tiger', 'lion']

console.log(strArr.find(animal => animal.length > 7))

console.log(arrNum.filter(num => num < 0))
console.log(arrNum.map(num => Math.abs(num)))
console.log(arrNum.sort((a, b) => b - a))