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

const STATUSSES = {
  PROGRESS: "In Progress",
  TODO: "To Do",
  DONE: "Done",
};

const PRIORITIES = {
  LOW: "low",
  HIGH: "high",
};

let list = [
  {
    name: "create a post",
    status: STATUSSES.PROGRESS,
    priority: PRIORITIES.LOW,
  },
  { name: "test", status: STATUSSES.DONE, priority: PRIORITIES.HIGH },
];

function checkStatusAndPriority(status, priority) {
  let count = 0;

  for (const key in STATUSSES) {
    if (STATUSSES[key] === status) count++;
  }

  for (const key in PRIORITIES) {
    if (PRIORITIES[key] === priority) count++;
  }

  return count === 2;
}

function findTaskInList(nameTask) {
  for (const obj of list) {
    if (obj.name === nameTask) return true;
  }
}

const addTask = (
  nameTask,
  status = STATUSSES.TODO,
  priority = PRIORITIES.LOW
) => {
  if (!nameTask) {
    console.log(MESSAGES.KEY_REQUIRED);
  } else if (findTaskInList(nameTask)) {
    console.log(MESSAGES.TASK_ALREADY_EXIST);
  } else {
    list.push({ name: nameTask, status, priority });
    console.log(MESSAGES.TASK_CREATED);
  }
};

const deleteTask = (nameTask) => {
  if (!nameTask) {
    console.log(MESSAGES.KEY_REQUIRED);
  } else if (!findTaskInList(nameTask)) {
    console.log(MESSAGES.TASK_NOT_EXIST);
  } else {
    list = list.filter((item) => item.name !== nameTask);
  }
};

const changeStatus = (nameTask, status, priority) => {
  if (!nameTask && !status && !priority) {
    console.log(MESSAGES.ALL_PARAMETRS_REQUIRED);
  } else if (!findTaskInList(nameTask)) {
    console.log(MESSAGES.TASK_NOT_EXIST);
  } else if (!checkStatusAndPriority(status, priority)) {
    console.log(MESSAGES.STATUS_OR_PRIORITY_NOT_EXIST);
  } else {
    list = list.map((item) => {
      if (item.name === nameTask) return { name: nameTask, status, priority };
      return item;
    });
    console.log(MESSAGES.TASK_UPDATED);
  }
};

const showList = () => {
  for (let task of list) {
    console.log(`"${task.name}": ${task.status} | ${task.priority}`);
  }

  for (let key in STATUSSES) {
    if (!list.some((task) => task.status === STATUSSES[key])) {
      console.log(`Nothing with status "${STATUSSES[key]}"`);
    }
  }

  for (let key in PRIORITIES) {
    if (!list.some((task) => task.priority === PRIORITIES[key])) {
      console.log(`Nothing with priority "${PRIORITIES[key]}"`);
    }
  }
};

const showListAdvanced = () => {
  function logTasks(key, type) {
    let res = "";
    list.forEach((task) => {
      if (task[type] === key) res += `\t"${task.name}"\n`;
    });
    console.log(`${key}\n ${res.length > 0 ? res : "\t -"}`);
  }

  for (let key in STATUSSES) {
    logTasks(STATUSSES[key], "status");
  }

  for (let key in PRIORITIES) {
    logTasks(PRIORITIES[key], "priority");
  }
};

// addTask
addTask("");
addTask("create a post");
addTask("coding", STATUSSES.TODO, PRIORITIES.HIGH);
console.log("\n");

// // deleteTask
deleteTask("");
deleteTask("make a shower");
deleteTask("coding");
console.log("\n");

// changeStatus
changeStatus("");
changeStatus("write a books", STATUSSES.TODO, PRIORITIES.HIGH);
changeStatus("create a post", "Checked", "Middle");
changeStatus("create a post", STATUSSES.TODO, PRIORITIES.HIGH);
console.log("\n");

// showList
showList();
console.log("\n");

// showListAdvanced
showListAdvanced();
