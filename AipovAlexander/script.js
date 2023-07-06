const users = ["1", "2", "3", "4", "5", "6"];

users.forEach((user) => {
  console.log(`Number is ${user}`);
});

const animals = ["cat", "dog", "elephant", "tiger", "lion"];
const animal = animals.find((ani) => ani.length > 7);
console.log(animal);

const numbers = [1, 11, -2, 3, -10, 4];
const number = numbers.filter((num) => num < 0);
console.log(number);

function absolute(num) {
  if (num < 0) {
    console.log(num * -1);
  } else {
    console.log(num);
  }
}
const absoluteNum = numbers.map((num) => absolute(num));
console.log(absoluteNum);

const notSortedNumbers = [1, 11, -2, 3, -10, 4];
const sortedNumbers = numbers.sort((a, b) => b - a);
console.log(sortedNumbers);
