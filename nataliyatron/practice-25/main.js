// Создать массив из целых чисел и используя метод forEach, вывести их в консоль с текстовым сообщением Number is ${number}

const numbersArray = [10, 20, 60, 30, 10, 50];
numbersArray.forEach((number) => console.log(`Number is ${number}`));

// Дан массив строк ['cat', 'dog', 'elephant', 'tiger', 'lion']. Найдите первое слово длиной больше 7 символов и выведите его в консоль.

const stringArray = ["cat", "dog", "elephant", "tiger", "lion"];
const longWords = stringArray.find((word) => word.length > 7);
console.log(longWords);

//Дан массив чисел [1, 11, -2, 3, -10, 4]. Создайте новый массив только из отрицательных чисел. Выведите его в консоль.

const numberArray = [1, 11, -2, 3, -10, 4];
const onlyNegativeNumbersArray = numberArray.filter((number) => number < 0);
console.log(onlyNegativeNumbersArray);

//Дан массив чисел [1, 11, -2, 3, -10, 4]. Создайте новый массив из абсолютных значений элементов и выведите его в консоль.

const numbersArr = [1, 11, -2, 3, -10, 4];
const absoluteValuesArray = numbersArr.map((number) => Math.abs(number));
console.log(absoluteValuesArray);

//Дан массив чисел [1, 11, -2, 3, -10, 4]. Отсортируйте массив по убыванию и выведите его в консоль.

const numberArr = [1, 11, -2, 3, -10, 4];
const sortedNumbers = numberArr.sort((a, b) => b - a);
console.log(sortedNumbers);
