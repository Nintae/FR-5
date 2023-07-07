// Задание #1

const massiveNumber = [0, 1, 2, 3];

massiveNumber.forEach(number => {
	console.log(`Number is ${number}`);
});

//Задание #2

const animals = ['cat', 'dog', 'elephant', 'tiger', 'lion'];

const findWord = animals.find(animal => animal.length > 7);
console.log(findWord);

//Задание #3

const numbersRandom = [1, 11, -2, 3, -10, 4];
const numbersForNewMassive = numbersRandom.filter(numberss => numberss < 0);
console.log(numbersForNewMassive);

// Задание №4

const newNumbersRandom = [1, 11, -2, 3, -10, 4];
const numbersForNewMassiveNew = newNumbersRandom.map(numberAbsolute => Math.abs(numberAbsolute));
console.log(numbersForNewMassiveNew);

// Задание #5

const sortedNumbersRandom = [1, 11, -2, 3, -10, 4];
const numbersForNewMassiveSort = sortedNumbersRandom.sort((numberSort1, numberSort2) => numberSort2 - numberSort1);
console.log(numbersForNewMassiveSort); 