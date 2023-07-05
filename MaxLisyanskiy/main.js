const OPERATION = {
  ADD_FIRST: "push",
  ADD_LAST: "unshift",
  DELETE_FIRST: "pop",
  DELETE_LAST: "shift",
};

const MESSAGES = {
  NOT_AVAILABLE: "Operation method or task name are not available",
  OPERATION_NOT_FOUND: "Operation method not found",
  ARRAY_EMPTY: "Tasks array is empty",
};

const tasks = new Array();

function addTask(action, task) {
  if (action === OPERATION.ADD_FIRST) return tasks.push(task);
  if (action === OPERATION.ADD_LAST) return tasks.unshift(task);

  console.log(MESSAGES.OPERATION_NOT_FOUND);
}

function deleteTask(action) {
  if (action === OPERATION.DELETE_FIRST) return tasks.pop();
  if (action === OPERATION.DELETE_LAST) return tasks.shift();

  console.log(MESSAGES.OPERATION_NOT_FOUND);
}

function logAllTasks() {
  if (tasks.length === 0) {
    console.log(MESSAGES.ARRAY_EMPTY);
  } else {
    for (const task of tasks) {
      console.log(task);
    }
  }
}

/*********/
addTask(OPERATION.ADD_FIRST, "read a book");
addTask(OPERATION.ADD_LAST, "go to the gym");

logAllTasks();

deleteTask(OPERATION.DELETE_FIRST);
deleteTask(OPERATION.DELETE_LAST);

logAllTasks();
