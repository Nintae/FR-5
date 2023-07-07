const STATUS = ["To Do", "Done", "In Progress"];

const todoList = [
  { name: "Прочитать книгу", status: STATUS[2] },
  { name: "Умыться", status: STATUS[1] },
  { name: "Пообедать", status: STATUS[2] },
];

const addTask = (todoList, name, status) => {
  const taskExists = todoList.find((task) => task.name === name);
  if (taskExists) {
    console.log(`Ошибка добавления задачи.\nЗадача "${name}" уже существует\n`);
  } else {
    todoList.push({ name, status });
  }
};

const deleteTask = (todoList, name) => {
  const taskIndex = todoList.findIndex((task) => task.name === name);
  if (taskIndex !== -1) {
    todoList.splice(taskIndex, 1);
  } else {
    console.log(`Ошибка удаления задачи.\nЗадача "${name}" не существует\n`);
  }
};

const changeStatus = (todoList, name, status) => {
  const task = todoList.find((task) => task.name === name);
  if (task) {
    task.status = status;
  } else {
    console.log(
      `Ошибка изменения статуса задачи.\nЗадача "${name}" не существует\n`
    );
  }
};

const showTodoList = (todoList) => {
  let todoResult = "";
  let inProgress = "";
  let done = "";
  for (const task of todoList) {
    if (task.status === STATUS[0]) {
      todoResult += `\t${task.name}\n`;
    } else if (task.status === STATUS[2]) {
      inProgress += `\t${task.name}\n`;
    } else if (task.status === STATUS[1]) {
      done += `\t${task.name}\n`;
    }
  }
  console.log(`
    ${STATUS[0]}:
    ${todoResult.length !== 0 ? todoResult : "\tНет запланированных задач\n"}
    ${STATUS[2]}:
    ${
      inProgress.length !== 0
        ? inProgress
        : "\tНет задач в процессе выполнения\n"
    }
    ${STATUS[1]}:
    ${done.length !== 0 ? done : "\tНет завершенных задач\n"}
    `);
};

addTask(todoList, "Потренероваться", STATUS[1]);
addTask(todoList, "Выйти на прогулку", STATUS[1]);
deleteTask(todoList, "Позавтракать");
changeStatus(todoList, "Умыться", STATUS[2]);
changeStatus(todoList, "Позавтракать", STATUS[1]);
showTodoList(todoList);
