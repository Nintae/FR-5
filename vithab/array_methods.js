// Создать массив из целых чисел и используя метод forEach,
// вывести их в консоль с текстовым сообщением Number is ${number}

const positiveNumbers = [3, 6, 4, 1, 2];
positiveNumbers.forEach(number => {
  console.log(`Number is ${number}`)
});

console.log('=========');

// дан массив строк ['cat', 'dog', 'elephant', 'tiger', 'lion'].
// найдите первое слово длиной больше 7 символов и выведите его в консоль

animals = ['cat', 'dog', 'elephant', 'tiger', 'lion'];
const firstSevenSymbolsWord = animals.find(animal => animal.length > 7);
console.log(firstSevenSymbolsWord);

console.log('=========');

// Дан массив чисел [1, 11, -2, 3, -10, 4].
// Создайте новый массив только из отрицательных чисел
// Выведите его в консоль

let numbers = [1, 11, -2, 3, -10, 4];
let negativeNumbers = numbers.filter(number => number <0);
console.log(negativeNumbers);

console.log('=========');

// Дан массив чисел [1, 11, -2, 3, -10, 4].
// Создайте новый массив из абсолютных значени

numbs = [1, 11, -2, 3, -10, 4];
const absNumbers = numbs.map(number => Math.abs(number));
console.log(`${numbs} >>> ${absNumbers}`);

console.log('=========');

// Дан массив чисел [1, 11, -2, 3, -10, 4].
// Отсортируйте массив по убыванию и выведите его в консоль.

const n = [1, 11, -2, 3, -10, 4];
const sortedNumbers = n.sort((number1, number2) => number2 - number1);
console.log(sortedNumbers);
