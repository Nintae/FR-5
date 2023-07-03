const STATUS = {
  TO_DO: "To DO",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
};

const toDoList = {
  listToDo: {
    "make a bed": STATUS.TO_DO,
  },
  listInProgress: {
    "create a new practice task": STATUS.IN_PROGRESS,
  },
  listDone: {
    "write a post": STATUS.DONE,
  },

  addTask(task, status) {
    if (status === "To DO") {
      this.listToDo[task] = status;
    } else if (status === "In Progress") {
      this.listInProgress[task] = status;
    } else if (status === "Done") {
      this.listDone[task] = status;
    }
  },
  deleteTask(task, status) {
    if (status === "To DO") {
      delete this.listToDo[task];
    } else if (status === "In Progress") {
      delete this.listInProgress[task];
    } else if (status === "Done") {
      delete this.listDone[task];
    }
  },
  changeTask(task, oldStatus, newStatus) {
    if (oldStatus === "To DO") {
      this.listToDo[task] = newStatus;
    } else if (oldStatus === "In Progress") {
      this.listInProgress[task] = newStatus;
    } else if (oldStatus === "Done") {
      this.listDone[task] = newStatus;
    } else {
      console.log(`The task: ${task} is not exist`);
    }
  },

  logDone() {
    // for (const task in toDoList.listDone) {
    //   console.log(`${toDoList.listDone[task]} -
    //    ${task}
    //   `);
    // }
    console.log(STATUS.DONE);
    for (const task in toDoList.listDone) {
      console.log(`
       -${task} 
      `);
    }
  },
  logToDo() {
    // for (const task in toDoList.listToDo) {
    //   console.log(`${toDoList.listToDo[task]} -
    //    ${task}
    //   `);
    // }
    console.log(STATUS.TO_DO);
    for (const task in toDoList.listToDo) {
      console.log(`
      -${task} 
      `);
    }
  },
  logInProgress() {
    // for (const task in toDoList.listInProgress) {
    //   console.log(`${toDoList.listInProgress[task]} -
    //    ${task}
    //   `);
    // }

    console.log(STATUS.IN_PROGRESS);
    for (const task in toDoList.listInProgress) {
      console.log(`
       -${task} 
      `);
    }
  },
  generalLog() {
    this.logToDo();
    this.logInProgress();
    this.logDone();
  },
};

toDoList.addTask("сделать кровать", "To DO");
toDoList.addTask("сделать завтрак", "In Progress");
toDoList.addTask("читать книга", "Done");
toDoList.addTask("не читать книга", "To DO");
toDoList.addTask("любить маму", "Done");

toDoList.generalLog();
