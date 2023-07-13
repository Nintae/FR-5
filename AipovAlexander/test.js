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
  { name: "test1", status: STATUSSES.PROGRESS, priority: PRIORITIES.HIGH },
  { name: "test2", status: STATUSSES.TODO, priority: PRIORITIES.LOW },
  { name: "test3", status: STATUSSES.DONE, priority: PRIORITIES.LOW },
  { name: "test4", status: STATUSSES.TODO, priority: PRIORITIES.HIGH },
  { name: "test5", status: STATUSSES.PROGRESS, priority: PRIORITIES.LOW },
  { name: "make a bed", status: STATUSSES.PROGRESS, priority: PRIORITIES.HIGH },
];

function findIndex(nameTask) {
  let index = list.findIndex((ind) => ind.name === nameTask);
  return index;
}

function checkTask(nameTask) {
  for (const task of list) {
    if (task.name === nameTask) return true;
  }
}

const delTask = (nameTask) => {
  let index = findIndex(nameTask);
  if (index !== -1) {
    list.splice(index, 1);
    console.log(MESSAGES.TASK_DELETED);
  } else if (!nameTask) {
    console.log(MESSAGES.ALL_PARAMETRS_REQUIRED);
  } else if (index === -1) {
    console.log(MESSAGES.TASK_NOT_EXIST);
  }
};

const addTask = (
  nameTask,
  status = STATUSSES.TODO,
  priority = PRIORITIES.LOW
) => {
  list.push({ name: nameTask, status, priority });
  console.log(MESSAGES.TASK_CREATED);
  if (!nameTask) {
    console.log(MESSAGES.ALL_PARAMETRS_REQUIRED);
  }
};

const changeTask = (nameTask, field, value) => {
  if (!checkTask(nameTask)) {
    console.log(MESSAGES.TASK_NOT_EXIST);
  } else if (!nameTask || !field || !value) {
    console.log(MESSAGES.ALL_PARAMETRS_REQUIRED);
  } else {
    let index = findIndex(nameTask);
    list[index][field] = value;
    console.log(MESSAGES.TASK_UPDATED);
  }
};

function showList() {
  for (const condition in STATUSSES) {
    console.log(`${STATUSSES[condition]}`);
    list.forEach((task) => {
      if (task.status === STATUSSES[condition]) {
        console.log(`Задача: ${task.name} с приоритетом ${task.priority}`);
      }
    });
  }
}

showList();
