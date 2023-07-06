let users = [1, 2, 3, 4, 5, 6];
users.forEach((number) => {
  console.log(`Number is ${number}`);
});

let numbers = [1, 2, -3, 4, 5, 6];

const findNegativeNumber = numbers.find((number) => number < 0);
console.log(findNegativeNumber);

const pets = ['cat', 'dog', 'elephant', 'lion', 'tiger'];
const findPets = pets.find((str) => str.length > 7);
console.log(findPets);

const animals = ['cat', 'dog', 'elephant', 'tiger', 'lion'];
const longWords = animals.filter((word) => word.length > 5);
console.log(longWords);

const users = [
  { name: 'Ivan', age: 18 },
  { name: 'Petr', age: 25 },
  { name: 'Anna', age: 20 },
];

const adults = users.filter((user) => user.age > 18);
console.log(adults);

const numbers = [1, 11, -2, 3, -10, 4];
const numberNegative = numbers.filter((number) => number < 0);
console.log(numberNegative);

const numbers = [1, 11, -2, 3, -10, 4];
const numberAbsolute = numbers.filter((num) => num > 0);
console.log(numberAbsolute);

const numbers = [1, 11, -2, 3, -10, 4];
const numberDefault = numbers.sort((b, a) => b - a);
console.log(numberDefault);
