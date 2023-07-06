const isNumbersOne = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
isNumbersOne.forEach( number => {console.log(`Number is ${number}`);});

const isStrings = ['cat', 'dog', 'elephant', 'tiger', 'lion'];
const firstWord = isStrings.find(length => length.length > 7);
console.log(`Массив: [${isStrings}]. Первое слово в массиве длиннее 7 символов = ${firstWord}.`);

const isNumbersTwo = [1, 11, -2, 3, -10, 4];
const onlyNegative = isNumbersTwo.filter(number => number < 0);
console.log(`Новый массив с отрицательными числами: [${onlyNegative}] из массива: [${isNumbersTwo}].`);

const absoluteNumbers = isNumbersTwo.map(number => Math.abs(number));
console.log(`Новый массив с абсолютными числами: [${absoluteNumbers}] из массива: [${isNumbersTwo}].`);

const sortedNumbers = isNumbersTwo.sort((a, b) => b - a);
console.log(`Отсортировали массив: [1,11,-2,3,-10,4] по убыванию и получили: [${sortedNumbers}].`);