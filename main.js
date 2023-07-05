let toDoList = [];
toDoList.push('почитать');
toDoList.push('помыть посуду');
toDoList.push('помыть машину');
let deleteLastItem = toDoList.pop();
toDoList.unshift('помыть машину');
for (const task of toDoList) {
  console.log(task);
}
