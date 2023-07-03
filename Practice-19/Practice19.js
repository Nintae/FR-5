let done = "done";
let inProgress = "in progress";
let toDo = "to do";

const taskList = {
  tasks: {
    "Make a bed": toDo,
    "Strads practice": toDo,
    "Morning push-ups": toDo,
  },
  deleteTask(name) {
      delete this.tasks[name];
  },
  changeStatusTask(name, status) {
    this.tasks[name] = status;
  },
  logTasks() {
    console.log("To Do:");
    for (point in taskList.tasks) {
      if (this.tasks[point] === toDo) {
        console.log(` ${point} `);
      } 
    }
    console.log("In progress:");
    for (point in taskList.tasks) {
      if (this.tasks[point] === inProgress) {
        console.log(` ${point} `);
      }
    }
    console.log("Done:");
    for (point in taskList.tasks) {
      if (this.tasks[point] === done) {
        console.log(` ${point} `);
      }
    }
  },
  addTask(name) {
    if (name in this.tasks) {
      console.log("This task already in list")
    } else {
      this.tasks[name] = toDo;
    }
  },
}

taskList.addTask('Go to work');
taskList.addTask('Morning push-ups');
taskList.deleteTask('"Morning push-ups');
taskList.changeStatusTask('Stada practice', 'in progress');
taskList.logTasks();