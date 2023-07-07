const message = {
  TASK_EXIST: 'Error: такая задача уже существует',
  NO_TASK: 'Error: задача отсутствует',
  ADD_TASK: 'Success: задача добавлена',
  DELETE_TASK: 'Success: задача удалена',
  TO_DO_FIELDS_EXIST: 'Error: статус или приоритет задачи аналогичен',
  CHANGE_TO_DO_FIELDS: 'Success: статус или приоритет задачи изменен',
};

const toDoStatus = {
  TO_DO: 'To Do',
  IN_PROGRESS: 'In Progress',
  DONE: 'Done',
};

const toDoPriority = {
  LOW: 'low',
  HIGH: 'high',
};

const list = [
  { name: 'позавтракать', status: toDoStatus.DONE, priority: toDoPriority.LOW },
  {
    name: 'сделать to do на массивах',
    status: toDoStatus.IN_PROGRESS,
    priority: toDoPriority.HIGH,
  },
  { name: 'собрать чемодан', status: toDoStatus.TO_DO, priority: toDoPriority.HIGH },
];

function checkToDo(taskToCheck) {
  const name = list.find(task => task.name === taskToCheck);
  return name !== undefined;
}

function checkStatPrior(ToCheck, field, value) {
  return list.find(task => task.name === ToCheck)[field] === value;
}

function addTask(task, status, priority) {
  if (!checkToDo(task)) {
    list.push({ name: task, status: status, priority: priority });
    console.log(message.ADD_TASK);
  } else {
    console.log(message.TASK_EXIST);
  }
}

function deleteTask(task) {
  if (!checkToDo(task)) {
    console.log(message.NO_TASK);
  } else {
    list.splice(list.indexOf(task), 1);
    console.log(message.DELETE_TASK);
  }
}
function changeToDo(task, field, newValue) {
  if (checkToDo(task)) {
    if (!checkStatPrior(task, field, newValue)) {
      const indexTask = list.findIndex(indexTask => indexTask.name === task);
      list[indexTask][field] = newValue;
      console.log(message.CHANGE_TO_DO_FIELDS);
    } else {
      console.log(message.TO_DO_FIELDS_EXIST);
    }
  } else {
    console.log(message.TASK_EXIST);
  }
}

function showToDo() {
  const showList = sortByStatus();
  printTask(showList.showToDo, toDoStatus.TO_DO);
  printTask(showList.showInProgress, toDoStatus.IN_PROGRESS);
  printTask(showList.showDone, toDoStatus.DONE);
}

function showToDoAdvanced() {
  const showList = sortByStatus();
  printTaskAdvanced(showList.showToDo, toDoStatus.TO_DO);
  printTaskAdvanced(showList.showInProgress, toDoStatus.IN_PROGRESS);
  printTaskAdvanced(showList.showDone, toDoStatus.DONE);
}

function sortByStatus() {
  const showList = {
    showToDo: [],
    showInProgress: [],
    showDone: [],
  };
  list.forEach(toDo => {
    if (toDo.status === toDoStatus.TO_DO) {
      showList.showToDo.push(toDo.name);
    }
    if (toDo.status === toDoStatus.IN_PROGRESS) {
      showList.showInProgress.push(toDo.name);
    }
    if (toDo.status === toDoStatus.DONE) {
      showList.showDone.push(toDo.name);
    }
  });
  return showList;
}
function printTask(showTask, status) {
  if (showTask.length === 0) {
    console.log(`Nothing is ${status}`);
  } else {
    showTask.forEach(toDo => {
      console.log(`${toDo} : ${status}`);
    });
  }
  console.log(`\n`);
}

function printTaskAdvanced(showTask, status) {
  console.log(`${status}:`);
  if (showTask.length === 0) {
    console.log(`\t - `);
  } else {
    showTask.forEach(toDo => {
      console.log(`\t "${toDo}"`);
    });
  }
  console.log(`\n`);
}

//add
addTask('покормить мужа', toDoStatus.TO_DO, toDoPriority.LOW); // добавление таски
addTask('собрать чемодан', toDoStatus.TO_DO, toDoPriority.HIGH); // добавление существующей таски
console.log(`\n`);
//deleted
deleteTask('покормить мужа'); // удаление такси
deleteTask('тупить на задачей'); // удаление несуществующей таски
console.log(`\n`);
//change status or priority
changeToDo('собрать чемодан', 'status', toDoStatus.IN_PROGRESS); // изменение статуса
changeToDo('покормить мужа', 'status', toDoStatus.TO_DO); // изменение статуса в отсутствующей таски
changeToDo('сделать to do на массивах', 'status', toDoStatus.IN_PROGRESS); // изменение статуса на аналогичный
changeToDo('собрать чемодан', 'priority', toDoPriority.LOW); // изменение приоритета
changeToDo('покормить мужа', 'priority', toDoPriority.HIGH); // изменение приоритета в отсутствующей таски
changeToDo('сделать to do на массивах', 'priority', toDoPriority.HIGH); // изменение приоритета на аналогичный
console.log(`\n`);
// show
showToDo();
// show advance
showToDoAdvanced();
