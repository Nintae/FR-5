const PROGRESS = {
  TO_DO: 'To Do',
  IN_PROGRESS: 'In Progress',
  DONE: 'Done',
};

const mainObject = {
  "create a new practice task": PROGRESS.IN_PROGRESS,
  "make a bed": PROGRESS.DONE,
  "write a post": PROGRESS.TO_DO,
};

function showTasks() {
  let toDoList = '';
  let inProgressList = '';
  let doneList = '';

  let toDoIsEmpty = true;
  let inProgressIsEmpty = true;
  let doneIsEmpty = true;

  for (const key in mainObject) {
    if (mainObject[key] === PROGRESS.TO_DO) {
      toDoList += key + '\n';
      toDoIsEmpty = false;
    }
  };

  if (toDoIsEmpty) {
    toDoList = `Nothing in ${PROGRESS.TO_DO}\n`;
  }

  for (const key in mainObject) {
    if (mainObject[key] === PROGRESS.IN_PROGRESS) {
      inProgressList += key + '\n';
      inProgressIsEmpty = false;
    }
  }

  if (inProgressIsEmpty) {
    inProgressList = `Nothing in ${PROGRESS.IN_PROGRESS}\n`;
  }

  for (const key in mainObject) {
    if (mainObject[key] === PROGRESS.DONE) {
      doneList += key + '\n';
      doneIsEmpty = false;
    }
  }

  if (doneIsEmpty) {
    doneList = `Nothing in ${PROGRESS.DONE}\n`;
  }

  console.log(`TO DO:\n${toDoList}`);
  console.log(`In Progress:\n${inProgressList}`);
  console.log(`Done:\n${doneList}`);
}

function addTask(key, value = 'To Do') {
  mainObject[key] = value;
}

function changeStatus(key, value) {
  if (key in mainObject) {
    mainObject[key] = value;
  } else {
    console.log(`The task ${key} does not exist.`);
  }
}

function checkTaskExist(key) {
  if (key in mainObject) {
    console.log(`The task exists! Here is the status: ${mainObject[key]}`);
  } else {
    console.log(`The task with key "${key}" does not exist.`);
  }
}

function deleteTask(key) {
  if (key in mainObject) {
    delete mainObject[key];
  } else {
    console.log(`The task "${key}" cannot be deleted because it does not exist.`);
  }
}

addTask("jake", PROGRESS.TO_DO);
changeStatus("create a new practice task", PROGRESS.DONE);
deleteTask('make a bed');
deleteTask('create a new practice task');
showTasks();
checkTaskExist('jake');
