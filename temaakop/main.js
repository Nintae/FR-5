let integralNumbers = [1, 2, 3, 4, 5, 6]

integralNumbers.forEach(number => console.log(number))


let animals = ['cat', 'dog', 'elephant', 'tiger', 'lion']

for (let animal of animals) {
  if (animal.length > 7) console.log(animal)
}

let numbers = [1, 11, -2, 3, -10, 4]

let negativeNumberOfNumbers = numbers.filter(number => number < 0)

console.log(negativeNumberOfNumbers)

let absoluteNumberOfNumbers = numbers.map(number => Math.abs(number))

console.log(absoluteNumberOfNumbers)

function decreaseNumbers(number1, number2) {
  if (number1 < number2) {
    return -1
  } else if (number1 === number2) {
    return 0
  } else {
    return 1
  }
}

numbers.sort(decreaseNumbers)

console.log(numbers)