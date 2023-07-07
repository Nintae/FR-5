// forEach
// const numbers = [1, 2, 3, 4, 5]

// numbers.forEach(n => {
//     console.log(`Number is ${n}`);
// })

// find
// const cars = ['Audi', 'BMW', 'Toyota', 'Tesla']

// const car = cars.find(car => car === 'BMW')

// console.log(car)

// indexOf
// const cars = ['Audi', 'BMW', 'Toyota', 'Tesla']

// const car = cars.indexOf('Tesla')

// console.log(car)


// task find
// const animals = ['cat', 'dog', 'elephant', 'tiger', 'lion']

// const wordWithMoreThan7Symbols = animals.find(word => word.length > 7)

// console.log(wordWithMoreThan7Symbols)


// includes
// const animals = ['cat', 'dog', 'elephant', 'tiger', 'lion']

// console.log(animals.includes('dog'));


// task filter
// const numbers = [1, 11, -2, 3, -10, 4]

// const negativeNumbers = numbers.filter(n => n < 0)

// console.log(negativeNumbers)

// task map
// const numbers = [1, 11, -2, 3, -10, 4]

// const absNumbers = numbers.map(n => Math.abs(n))

// console.log(absNumbers);


// task sort
const numbers = [1, 11, -2, 3, -10, 4]

console.log(numbers.sort((a, b) => b - a));
