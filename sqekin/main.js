const STATUS_TODO = "To Do";
const STATUS_INWORK = "In Work";
const STATUS_DONE = "Done";
const IS_EMPTY_MESSAGE = "Как-то пустовато..";
const DONE_MESSAGE = "Задач выполнено - "

const taskList = {
  list: {},
};

// Функция для добавления задачи
const addTask = (taskName) => (taskList.list[taskName] = STATUS_TODO);

// Функция для изменения статуса задачи
const changeStatus = (taskName, status) => (taskList.list[taskName] = status);

// Функция удаления задачи
const deleteTask = (taskName) => delete taskList.list[taskName];

// Функция вывода результата
function showList() {
  let counterToDo = 0;
  let counterInWork = 0;
  let counterDone = 0;
  let todoTasks = "";
  let inworkTasks = "";
  let doneTasks = "";

  for (const task in taskList.list) {
    switch (taskList.list[task]) {
      case STATUS_TODO:
        todoTasks += `    "${task}"\n`;
        counterToDo++;
        break;

      case STATUS_INWORK:
        inworkTasks += `    "${task}"\n`;
        counterInWork++;
        break;

      case STATUS_DONE:
        doneTasks += `    "${task}"\n`;
        counterDone++;
        break;
    }
  }

  switch (counterToDo || counterInWork || counterDone) {
    case 0:
      console.log(IS_EMPTY_MESSAGE);
      return;

    default:
      console.log(STATUS_TODO + ": " + counterToDo);
      if (isFinite(todoTasks)) console.log("    -");
      console.log(`${todoTasks}`);
      console.log(STATUS_INWORK + ": " + counterInWork);
      if (isFinite(inworkTasks)) console.log("    -");
      console.log(`${inworkTasks}`);
      console.log(STATUS_DONE + ": " + counterDone);
      if (isFinite(doneTasks)) console.log("    -");
      console.log(`${doneTasks}`);
      console.log(DONE_MESSAGE, counterDone);
      return;
  }
}

addTask("Procrastination");
addTask("Education");
addTask("Onjects");
addTask("Arrow function");
changeStatus("Onjects", "Done");
changeStatus("Arrow function", "Done");
deleteTask("Procrastination");

showList();
