// let numbers = [1, 2, 3, 4, 5];
// numbers.forEach(console.log(`Numbers is ${numbers}`));

let animals = ['cat', 'dog', 'elephant', 'tiger', 'lion'];
let numbers = [1, 11, -2, 3, -10, 4];
const letterLengthFind = () => {
  const animalFind = animals.find((animal) => animal.length > 7);
  console.log(animalFind);
};
letterLengthFind();

const filterNumbers = () => {
  const newArray = numbers.filter((number) => number.valueOf() < 0);
  console.log(newArray);
};
filterNumbers();

const sortedNumbers = numbers.sort((a, b) => b - a);
console.log(sortedNumbers);
