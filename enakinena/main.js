// console.log(0 / 0);
// console.log(isNaN("str"));
// console.log(isNaN("123"));
// console.log(isNaN(30 + "Привет"));
// console.log(isNaN(30 + 30));

// console.log(isNaN(0 / 0)); // true
// console.log(isNaN("1234")); // false
// console.log(isNaN("str")); // true
// console.log(isNaN("123,4")); // false
// console.log(isNaN("sdat" / 2)); // true
// console.log(isNaN("1234" / 2)); // false
// console.log(isNaN(undefined)); // true
// console.log(isNaN({})); // true
// console.log(isNaN(null)); // false
// console.log(isNaN("")); // false
// console.log(isNaN(" ")); // false

// isNaN это проверка, которая проверяет является ли значение NaN(не числовым значением)

/*

const numFixed = (a, b) => console.log(a.toFixed(b));

numFixed(22.331, 2);

const randomNumber = () => console.log(Math.random());
const ceilNumber = (a) => console.log(Math.ceil(a));
const floorNumber = (a) => console.log(Math.floor(a));
const minNumber = (a, b) => console.log(Math.min(a, b));
const maxNumber = (a, b) => console.log(Math.max(a, b));
const truncNumber = (a) => console.log(Math.trunc(a));
const powNumber = (a, b) => console.log(Math.pow(a, b));
const roundNumber = (a) => console.log(Math.round(a));

randomNumber();
ceilNumber(2.4);
floorNumber(2.9);
minNumber(4, 15);
maxNumber(2, 30);
truncNumber(5.25);
powNumber(5, 5);
roundNumber(2.4);

*/

/*

const randomNumber = () => console.log(Math.random());

randomNumber();

const floorNumber = (a) => console.log(Math.floor(a));

floorNumber(2.2);

const ceilNumber = (a) => console.log(Math.ceil(a));

ceilNumber(2.3);

const powNumber = (a, b) => console.log(Math.pow(a, b));

powNumber(2, 8);

const minNumber = (a, b) => console.log(Math.min(a, b));

minNumber(6, 15);

const maxNumber = (a, b) => console.log(Math.max(a, b));

maxNumber(6, 15);

const truncNumber = (a) => console.log(Math.trunc(a));

truncNumber(4.33);

const roundNumber = (a) => console.log(Math.round(a));

roundNumber(58.5);

const numFixed = (a, b) => console.log(a.toFixed(b));

numFixed(14.393, 2);

*/

// Метод toFixed(n) - округляет число до n знаков после запятой,
// и возвращает строковое представление результат

/*

const numFixed = (a, b) => console.log(a.toFixed(b));

numFixed(32.344, 1);

let numOne = 12.35;
console.log(numOne.toFixed(1)); // строковое представление
console.log(+numOne.toFixed(1)); // числовое представление

*/

// Существуют специальные числовые значения такие как - Infinity - бесконечность и NaN
// - ошибка вычисления. Эти значения также являются типом данных number
// но не являются обычными числами.
// Для проверки таких значений существуют специальные функции

// Первая функция(проверка) isNaN - проверяет,
// возвращается ли значение NaN или нет

// Проверка isNaN
// console.log(Number(25 + "Привет!"));
// console.log(isNaN(25 + "Привет"));

// Проверка isFinite
// Преобразует аргумент в число и возвращает true, если оно является
// обычным числом

/*

console.log(isFinite("25")); // "25" -> 25 -> true
console.log(isFinite("Привет!")); // NaN(спец. значение) -> false
console.log(isFinite(10 / 0)); // Infitity -> false
console.log(isFinite(0 / 10)); // 0 -> true

*/

// Преобразовать строку в число можно с помощью унарного оператора сложения,
// либо специальной функции Number.

// let valueOne = +"150";
// console.log(valueOne);
// console.log(typeof valueOne);

//parseInt и parseFloat

/*
Мы часто сталкиваемся со значениями
у которых есть единица измерения
Для получения чисел из такой строки существуют parseInt и parseFloat.
Если в процессе чтения возникает ошибка, они возвращают полученное до
ошибки число.

Функция parseInt возвращает целое число, а parseFloat
возвращает число с плавающей точкой:

*/

// let valueTwo = +"150px";
// console.log(valueTwo);
// console.log(typeof valueTwo);

// let valueOne = parseInt("150.58px");
// console.log(valueOne);
// console.log(typeof valueOne);

// let valueTwo = parseFloat("150.58px");
// console.log(valueTwo);
// console.log(typeof valueTwo);

// let valueThree = parseInt("asc150.59");
// console.log(valueThree);
// console.log(typeof valueThree);

// let value = parseFloat("135.58px");
// console.log(value);
// console.log(typeof value);

// console.log(Number(25 + "Привет"));
// console.log(isNaN(25 + "Привет"));

// let numThree = Math.floor(-2.2);
// console.log(numThree);

// let sumElement = 1.005 + Number.EPSILON;

// let numOne = Math.round(sumElement * 100) / 100;
// console.log(numOne);

// let value = parseFloat("135.58px");
// console.log(value);
// console.log(typeof value);

// let value = 58 + "Фрилансер";
// if (58 + "Фрилансер" == NaN) {
//   console.log("Результат выражения NaN");
// }

// console.log(value);
// console.log(typeof value);

// let maxNumber = Math.max(10, 58, 39, -150, 0);
// console.log(maxNumber);

// let numberX = 58.858;
// console.log(Math.trunc(numberX));

// let valueOne = parseFloat("1592.24px");
// console.log(valueOne);

// let valueTwo = parseInt("1592.24px");
// console.log(valueTwo);

// let valueThree = parseFloat("As1592.24px");
// console.log(valueThree);
