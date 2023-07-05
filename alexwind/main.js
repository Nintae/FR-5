/* Создать массив, в котором будут храниться задачи
Использовать методы массива чтобы добавлять и удалять задач
Используйте методы массива чтобы вывести все задачи
 */

/* 
splice - delete elements from array (from, to) and return new array with this elements
slice - return new array (from, to)
shift - return 1st element in array and do new array with this element
unshift - add new elements in start of array and return new length
*/
let array = ['Code', 'Eat', 'Repeat'];

console.log(array.shift()); // возвращает первый элемент массива
console.log(array); // вывод массива
console.log(array.unshift('Sleep', 'WokeUp')); //добавляет новые элементы в начало массива
console.log(array.splice(0, 3)); //удаляет выбранные элементы (от, до) возвращает новый массив из оставшихся чисел
console.log(array)

let NewArray = ['Gaming', 'Walking', 'Streaming']

console.log(NewArray.slice(2, 3)) //возвращает новый массив из выделенных элементов 


