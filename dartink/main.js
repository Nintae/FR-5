// const numbers = Array.of(6, 5, -89, 54, 355);
// numbers.forEach(number => {
//   console.log(`Number is ${number}`);
// });


// const animals = ['cat', 'dog', 'elephant', 'tiger', 'lion'];
// const firstWord = animals.find(animal => animal.length > 7);
// console.log(firstWord);


// const numbers = Array.of(1, 11, -2, 3, -10, 4);
// const negativeNumber = numbers.filter(number => number < 0);
// console.log(negativeNumber);

// const numbers = Array.of(1, 11, -2, 3, -10, 4);
// const absoluteValues = numbers.map(number => Math.abs(number));
// console.log(absoluteValues);

const numbers = [1, 11, -2, 3, -10, 4];
numbers.sort((a, b) => b - a);
console.log(numbers); 
