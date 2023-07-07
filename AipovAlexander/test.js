const STATUSSES = {
  PROGRESS: "In Progress",
  TODO: "To Do",
  DONE: "Done",
};

const PRIORITIES = {
  LOW: "low",
  HIGH: "high",
};

const MESSAGES = {
  ALL_PARAMETRS_REQUIRED:
    "Error: Необходимо указать название, статус и приоритет задачи!",
  KEY_REQUIRED: "Error: Необходимо указать название задачи!",
  TASK_ALREADY_EXIST: "Error: Задача с таким именем уже создана!",
  TASK_NOT_EXIST: "Error: Задачи с таким именем не существует!",
  STATUS_OR_PRIORITY_NOT_EXIST:
    "Error: Такой тип статуса или приоритета не существует!",
  TASK_CREATED: "Success: Задача успешно создана!",
  TASK_UPDATED: "Success: Задача успешно обновлена!",
  TASK_DELETED: "Success: Задача успешно удалена!",
};

let list = [
  { name: "create a post", status: STATUSSES.TODO, priority: PRIORITIES.LOW },
  { name: "test", status: STATUSSES.DONE, priority: PRIORITIES.HIGH },
  { name: "make a bed", status: STATUSSES.PROGRESS, priority: PRIORITIES.HIGH },
];

const deleteTask = (taskName) => {
  let index = list.findIndex((item) => item.name === taskName);
  if (index != -1) {
    list.splice(index, 1);
    console.log(MESSAGES.TASK_DELETED);
  } else {
    console.log(MESSAGES.STATUS_OR_PRIORITY_NOT_EXIST);
  }
};

const addTask = (taskName, status, priority) => {
  let index = list.findIndex((item) => item.name === taskName);
  if (index != -1) {
    list.push({ name: taskName, status, priority });
    console.log(MESSAGES.TASK_CREATED);
  } else {
    console.log(MESSAGES.ALL_PARAMETRS_REQUIRED);
  }
};

const changeTask = (taskName, status, priority) => {
  let index = list.findIndex((item) => item.name === taskName);
  if (index !== -1) {
    list[index].status = status;
    list[index].priority = priority;
    console.log(MESSAGES.TASK_UPDATED);
  } else {
    console.log(MESSAGES.TASK_NOT_EXIST);
  }
};

const showList = () => {
  for (let task of list) {
    console.log(`"${task.name}": ${task.status} | ${task.priority}`);
  }
};

showList();
