let toDoList = ['почитать', 'помыть посуду', 'помыть машину'];
let tasksCount = toDoList.length;
console.log(tasksCount);
toDoList.unshift ('сделать зарядку');
toDoList.push('приготовиться ко сну');
console.log(toDoList);
const lastItem = toDoList.pop();
console.log(lastItem);
let firstItem = toDoList.shift();
console.log(firstItem);
let deletedTask = toDoList.splice(1, 1);
console.log(deletedTask);
for (const task of toDoList) {
    console.log(task);
  };

