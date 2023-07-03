const STATUS_TODO = "To Do";
const STATUS_INWORK = "In Work";
const STATUS_DONE = "Done";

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
  let counter = 0;
  let todoTasks = "";
  let inworkTasks = "";
  let doneTasks = "";

  for (const task in taskList.list) {
    switch (taskList.list[task]) {
      case STATUS_TODO:
        todoTasks += `    "${task}"\n`;
        break;

      case STATUS_INWORK:
        inworkTasks += `    "${task}"\n`;
        break;

      case STATUS_DONE:
        doneTasks += `    "${task}"\n`;
        counter++;
        break;
    }
  }

  switch (counter) {
    case 0:
      console.log("Выполненных задач нет");
      return;

    default:
      console.log(STATUS_TODO + ":");
      if (isFinite(todoTasks)) console.log("    -");
      console.log(`${todoTasks}`);
      console.log(STATUS_INWORK + ":");
      if (isFinite(inworkTasks)) console.log("    -");
      console.log(`${inworkTasks}`);
      console.log(STATUS_DONE + ":");
      if (isFinite(doneTasks)) console.log("    -");
      console.log(`${doneTasks}`);
      console.log(`Задач выполнено - ${counter}`);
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
