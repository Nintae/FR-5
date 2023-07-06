let toDoList = ['почитать', 'помыть посуду', 'помыть машину', 'посадить цветы'];
function addTask (task) {
  for (const arrayTask of toDoList) {
    if (task === arrayTask) {
      console.log(`Задание (${task}) уже было в списке!!!`);
      return;
    }
  }
  toDoList.push(task);
}
function deleteTask (nameTask) {
    let count = 0;
for (const task of toDoList) {
  if (nameTask !== task) {
    count +=1;
  }else {
    toDoList.splice(count, 1);
  }
} }
function showToDoList () {
  for (const task of toDoList) {
    console.log(task);
  }
}
addTask('ПРИГОТОВИТЬ ЕДУ!');
addTask('помыть посуду')
deleteTask('помыть машину');
showToDoList();