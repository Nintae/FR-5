const Arrayy = [1, 2, 3, 4, 5, 6, 7, 8, 9]

Arrayy.forEach( arr => {
    console.log(`Number is ${arr}`)
})
console.log("I find new number - " + Arrayy.find(arrr => arrr >= 8));
console.log("New number index - " + Arrayy.findIndex(arrr => arrr >= 8));
console.log("Number before him - " + Arrayy.indexOf(7));
console.log("Next number exists - " + Arrayy.includes(9));

const ZOO = ['cat', 'spyder-dog', 'elephant', 'tiger', 'lion'];

let result = ZOO.find(zooArr => zooArr.length > 7)
console.log(result)

const numer = [1, 11, -2, 3, -10, 4];

const result1 = numer.filter(user => user < 0)
console.log(result1)

const result2 = numer.map(user => Math.abs(user))
console.log(result2)

const sortedNumbers = numer.sort((a, b) => b - a);
console.log(sortedNumbers)

const res3 = result1.concat(result2)
console.log(res3)
console.log(res3.join("_"))