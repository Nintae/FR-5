const TODO = "To Do";
const INPROGRESS = "In Progress";
const DONE = "Done";

const toDoList = {
  list: {
    "have a breakfast": DONE,
    "learn English": DONE,
    "clean up": INPROGRESS,
    "practice JavaScript": INPROGRESS,
    "read a book": TODO,
    "make a run": TODO,
    "watch TV series": TODO,
  },

  addTask(title) {
    this.list[title] = TODO;
  },

  changeStatus(title, status) {
    this.list[title] = status;
  },

  removeTask(title) {
    delete this.list[title];
  },

  showList() {
    for (const title in this.list) {
      console.log(title + ": " + this.list[title]);
    }
  },
};

toDoList.changeStatus("clean up", "Done");
toDoList.changeStatus("read a book", "In Progress");
toDoList.removeTask("watch TV series");
toDoList.addTask("call a friend");
toDoList.addTask("cook dinner");
toDoList.showList();
