//Метод push()
const toDoList = Array.of("get up", "have a breakfast", "go for a walk");
const lastItem = "learn javascript";
toDoList.push(lastItem);
console.log(toDoList);

//Метод pop()
const deleteItem = toDoList.pop();
console.log(deleteItem);
console.log(toDoList);

//Метод shift()
const firstItem = toDoList.shift();
console.log(firstItem);
console.log(toDoList);

//Метод unshift()
const addItem = toDoList.unshift("read a book");
console.log(addItem);
console.log(toDoList);

//Метод slice()
const firstTwoTasks = toDoList.slice(0, 2);
console.log(firstTwoTasks);

//Метод splice()
toDoList.splice(1, 0, "clean a flat", "wash a car");
console.log(toDoList);

//Цикл for of
for (const task of toDoList) {
  console.log(task);
}
