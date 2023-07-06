
const allNumb = [3, 4, 5];

allNumb.forEach(allNumb => {
  console.log(`Number is ${allNumb}`);
})


const animals = ['cat', 'dog', 'elephant', 'tiger', 'lion'];

const firstBigAnimal = animals.find(animals => animals.length > 7);
console.log(firstBigAnimal);

const dangerNumbers = [1, 11, -2, 3, -10, 4];
const negativNumbers = dangerNumbers.filter(dangerNumbers => dangerNumbers < 0);
console.log(negativNumbers);

const newNumbers = [1, 11, -2, 3, -10, 4];
const myNum = newNumbers.map(newNumbers => Math.abs(newNumbers));
console.log(myNum);