const array = [1, 2, 3, 4, 5]
array.forEach(number => console.log(`Number is ${number}`))

const peoples = [
    {name: 'Peter', age: 19},
    {name: 'Kirill', age: 27},
    {name: 'Artem', age: 18},
]

const artemIndex = peoples.findIndex(user => user.name === 'Artem')
console.log(artemIndex)

const animals = ['cat', 'dog', 'elephant', 'tiger', 'lion']
console.log(animals.find(animal => animal.length > 7))

const numberArray = [1, 11, -2, 3, -10, 4]
const negativeNumbers = numberArray.filter(number => number < 0)
console.log(negativeNumbers)

const absNumbers = numberArray.map(number => Math.abs(number))
console.log(absNumbers)

numberArray.sort((a, b) => b - a)
console.log(numberArray)
numberArray.reverse()
console.log(numberArray)