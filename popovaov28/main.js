// 1. Создать массив из целых чисел и используя метод forEach, вывести их в консоль с текстовым сообщением Number is ${ number }
let numbersArr = [1, 2, 3, 4, 5];
numbersArr.forEach(number => {
  console.log(`Number is ${number}`);
});

// 2.дан массив строк ['cat', 'dog', 'elephant', 'tiger', 'lion']. найдите первое слово длиной больше 7 символов и выведите его в консоль
let animals = ['cat', 'dog', 'elephant', 'tiger', 'lion', 'crocodile'];
for (const animal of animals) {
  if (animal.length > 7) {
    console.log(animal);
    break;
  }
}

//3. Дан массив чисел [1, 11, -2, 3, -10, 4]. Создайте новый массив только из отрицательных чисел. Выведите его в консоль
let numbers = [1, 11, -2, 3, -10, 4];
const negativeNumber = numbers.filter(number => number < 0);
console.log(negativeNumber);

//4. Дан массив чисел [1, 11, -2, 3, -10, 4]. Создайте новый массив из абсолютных значений элементов и выведите его в консоль.
// let Numbers = [1, 11, -2, 3, -10, 4];
const moduleNumbers = numbers.map(number => Math.abs(number));
console.log(moduleNumbers);

//5.Дан массив чисел [1, 11, -2, 3, -10, 4]. Отсортируйте массив по убыванию и выведите его в консоль.
// let numbers = [ 1, 11, -2, 3, -10, 4 ];
const sortedNumbers = numbers.sort((a, b) => b - a);
console.log(sortedNumbers);
