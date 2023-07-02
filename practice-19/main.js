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
};

toDoList.changeStatus("clean up", "Done");
toDoList.changeStatus("read a book", "In Progress");
toDoList.removeTask("watch TV series");
toDoList.addTask("call a friend");
toDoList.addTask("cook dinner");

function showList() {
  for (const title in toDoList.list) {
    if (toDoList.list[title] === "To Do") {
      console.log("To do:\n\t" + title);
    } else if (toDoList.list[title] === "In Progress") {
      console.log("In Progress:\n\t" + title);
    } else if (toDoList.list[title] === "Done") {
      console.log("Done:\n\t" + title);
    }
  }
}

console.log(showList());