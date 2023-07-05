// Создать массив, в котором будут храниться задачи
// Использовать методы массива чтобы добавлять и удалять задач
// Используйте методы массива чтобы вывести все задачи
'use strict'

const ToDoList = ["eat", "run", "read", "sleep"];

console.log(ToDoList.push("FAST"));
console.log(ToDoList);
console.log(ToDoList.pop());
console.log(ToDoList);

console.log(ToDoList.shift());
console.log(ToDoList);
console.log(ToDoList.unshift("FAST"));
console.log(ToDoList);
const ToDoList2 = ToDoList.slice(0, ToDoList.length);
console.log(ToDoList2);

console.log(ToDoList.splice(0, 2, "FASTR", "Izzy"))
for( const task of ToDoList) {
    console.log(task)
}