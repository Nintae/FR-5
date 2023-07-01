const taskList = {};

const statusTask = {
  IN_PROGRESS: "В процессе",
  DONE: "Сделано",
  TO_DO: "Надо сделать",
};

const displayTaskList = () => {
  console.log("Список задач:");
  for (const task in taskList) {
    console.log(`${task}: ${taskList[task]}`);
  }
};

const isValidTask = (task) => task in taskList;

const updateStatus = (task, newStatus) => {
  taskList[task] = newStatus;
  console.log(`Статус задачи "${task}" изменен на "${newStatus}".`);
};

const changeStatus = (task, newStatus) => {
  if (isValidTask(task)) {
    updateStatus(task, newStatus);
  } else {
    console.log(`Задача "${task}" не найдена.`);
  }
};

const addTask = (task, status = statusTask.TO_DO) => {
  if (!(task in taskList)) {
    taskList[task] = status;
    console.log(`Задача "${task}" добавлена.`);
  } else {
    console.log(`Задача "${task}" уже существует.`);
  }
};

const deleteTask = (task) => {
  if (task in taskList) {
    delete taskList[task];
    console.log(`Задача "${task}" удалена.`);
  } else {
    console.log(`Задача "${task}" не найдена.`);
  }
};

addTask("Выполнить урок в Strada");
addTask("Пойти в ресторан вечером");
addTask("Выйти на прогулку");

deleteTask("Выйти на прогулку");

changeStatus("Выполнить урок в Strada", statusTask.IN_PROGRESS);
changeStatus("Выполнить урок в Strada", statusTask.TO_DO);
changeStatus("Пойти в ресторан вечером", statusTask.IN_PROGRESS);
changeStatus("Выполнить урок в Strada", statusTask.DONE);

displayTaskList();
