const ToDo = {
  list: {
    "create a new practice task": "In Progress",
    "make a bed": "Done", 
    "write a post": "To Do",
  },
  addTask(newTask, status="To Do") {
    this.list[newTask] = status;
  },
  deleteTask(name) {
    delete this.list[name];
  },
changeStatus(task,status) {
    this.list[task] = status
}
};
ToDo.addTask("заправить кровать");
ToDo.deleteTask("write a post")
ToDo.changeStatus("заправить кровать","DONE")
console.log(ToDo);
