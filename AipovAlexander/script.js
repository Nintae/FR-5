let toDoList = ["почитать", "помыть посуду", "помыть машину", "посадить цветы"];

function addNewTask(task) {
  toDoList.push(task);
}

function deleteTask(task) {
  for (let i = 0; i < toDoList.length; i++) {
    if (toDoList[i] === task) {
      toDoList.splice(i, 1);
      return;
    } else {
      console.log("Задача не найдена");
      return;
    }
  }
}

function log() {
  for (const task of toDoList) {
    console.log(task);
  }
}

deleteTask("почитать");
log();
