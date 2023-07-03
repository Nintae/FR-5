const STATUS = {
  TO_DO: "To DO",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
};

const toDoList = {
  listToDo: {
    "make a bed": STATUS.TO_DO,
  },
  listInProgress: {},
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
  changeTask(task, newStatus) {
    if (newStatus === STATUS.TO_DO) {
      this.listToDo[task] = newStatus;
    } else if (newStatus === STATUS.IN_PROGRESS) {
      this.listInProgress[task] = newStatus;
    } else if (newStatus === STATUS.DONE) {
      this.listDone[task] = newStatus;
    }
  },

  logDone() {
    if (Object.keys(this.listDone).length === 0) {
      console.log("All task lists are empty");
    } else {
      console.log(STATUS.DONE);
      for (const task in toDoList.listDone) {
        console.log(`
         -${task} 
        `);
      }
    }
  },
  logToDo() {
    if (Object.keys(this.listToDo).length === 0) {
      console.log("All task lists are empty");
    } else {
      console.log(STATUS.TO_DO);
      for (const task in toDoList.listToDo) {
        console.log(`
         -${task} 
        `);
      }
    }
  },
  logInProgress() {
    if (Object.keys(this.listInProgress).length === 0) {
      console.log("All task lists are empty");
    } else {
      console.log(STATUS.IN_PROGRESS);
      for (const task in toDoList.listInProgress) {
        console.log(`
         -${task} 
        `);
      }
    }
  },
  generalLog() {
    if (
      Object.keys(this.listToDo).length === 0 &&
      Object.keys(this.listInProgress).length === 0 &&
      Object.keys(this.listDone).length === 0
    ) {
      console.log("All task lists are empty");
    } else {
      this.logToDo();
      this.logInProgress();
      this.logDone();
    }
  },
};

toDoList.addTask("сделать кровать", "To DO");

toDoList.addTask("читать книга", "Done");
toDoList.addTask("не читать книга", "To DO");
toDoList.addTask("любить маму", "Done");

toDoList.changeTask("make a bed", STATUS.DONE);

toDoList.logInProgress();
