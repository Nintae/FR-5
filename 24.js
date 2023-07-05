//массивы


let toDoList = ['почитать', 'встать с кровати', 'купить машину', 'постирать'];
let tasksCount = toDoList.length;
console.log(tasksCount); 


const lastElement = toDoList[toDoList.length - 1];
console.log(lastElement);

toDoList[0] = 'поиграть';
console.log(toDoList);

toDoList.push('сделать зарядку');
console.log(toDoList);

let firstItem = toDoList.shift();
console.log(toDoList);
console.log(firstItem);

console.log(toDoList);

toDoList.unshift('прочесть страду');
console.log(toDoList);

let firstTwoTasks = toDoList.slice(0, 2);
console.log(firstTwoTasks);

let deletedTask = toDoList.splice(1, 1);
console.log(deletedTask);
console.log(toDoList);

for (const task of toDoList) {
    console.log(task);
  }

  