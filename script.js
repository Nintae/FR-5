const STATUS = {
  IN_PROGRESS: "In progress",
  DONE: "Done",
  TO_DO: "To Do",
};

const PRIORITY = {
  HIGH: "High",
  MEDIUM: "Medium",
  LOW: "Low",
};

const ERROR = {
  WRONG_STATUS: "Wrong status",
  WRONG_TASK: "Wrong task",
  WRONG_PRIORITY: "Wrong priority",
  DELETE_ERR: "Nothing to delete",
};

const list = [];

function addTask(name, priority) {
  if (name === "" || name === undefined || typeof name === "number") {
    return ERROR.WRONG_TASK;
  } else if (priority === "" || priority === undefined || typeof priority === "number") {
    return ERROR.WRONG_PRIORITY;
  } else {
    let task = { name, status: STATUS.TO_DO, priority };
    list.unshift(task);
    console.log("Task has been added.");
  }
}

function deleteTask(findName) {
  const taskToDelete = list.findIndex((task) => task.name === findName);
  if (taskToDelete === -1) {
    return ERROR.DELETE_ERR;
  } else {
    list.splice(taskToDelete, 1);
    console.log("Task has been deleted.");
  }
}

function showAllTasks() {
  list.forEach(console.log);
}

function changeStatus(findName, status) {
  const taskToChange = list.findIndex((task) => task.name === findName);
  if (taskToChange === -1) {
    return ERROR.WRONG_TASK;
  } else {
    list[taskToChange].status = status;
  }
}
