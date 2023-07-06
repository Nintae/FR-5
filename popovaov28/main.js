const TASK_EXIST = 'Error: данная задача уже существует';
const NO_TASK = 'Error: данная задача отсутствует';

let toDoList = ['постирать вещи', 'помыть посуду', 'собрать чемодан'];

function checkToDo(task) {
  return toDoList.includes(task);
}

function addTask(task) {
  if (checkToDo(task)) {
    console.log(TASK_EXIST);
  } else {
    toDoList.push(task);
  }
}

function deleteTask(task) {
  if (!checkToDo(task)) {
    console.log(NO_TASK);
  } else {
    toDoList.splice(toDoList.indexOf(task), 1);
  }
}

function showTasks() {
  let show = toDoList.slice(0, toDoList.length);
  console.log(show);
}

function anotherShow() {
  for (i = 0; i < toDoList.length; i++) {
    console.log(toDoList[i]);
  }
}

addTask('покормить мужа');
deleteTask('помыть посуду');
showTasks();
anotherShow();
