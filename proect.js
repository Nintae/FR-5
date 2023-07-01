const list = {
  "create a new practice task": "In Progress",
  "make a bed": "Done",
  "write a post": "To Do",
};

const addTask = (note) => (list[note] = "To Do");

const changeStatus = (note, status) => (list[note] = status);

const deleteTask = (note) => (list[note] = "Sleep");

addTask("Work");
addTask("Walk");
deleteTask("Sleep");

changeStatus("Work", "In Progress");

for (const note in list) {
  console.log(note + ": " + list[note]);
}
