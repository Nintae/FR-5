const STATUS = {
  TO_DO: "To DO",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
};

const toDoList = {
  list: {
    "create a new practice task": STATUS.IN_PROGRESS,
    "make a bed": STATUS.TO_DO,
    "write a post": STATUS.DONE,
  },
  addTask(task, status) {
    this.list[task] = status;
  },
  deleteTask(task) {
    delete this.list[task];
  },
  changeTask(task, newStatus) {
    if (task in this.list) {
      this.list[task] = newStatus;
    } else {
      console.log(`The task: ${task} is not exist`);
    }
  },

  checkTask(task) {
    if (task in this.list) {
      console.log(
        `The task is exist! Here is the value: ${toDoList.list[task]} - ${task}`
      );
    } else {
      console.log(
        `Task with name: "${task}" is not exist in list. Maybe task is deleted!`
      );
    }
  },

  log() {
    for (const task in toDoList.list) {
      console.log(`${toDoList.list[task]} -
       ${task} 
      `);
    }
  },
};

toDoList.changeTask("make a bed", "To Do");

toDoList.log();
