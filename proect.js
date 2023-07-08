const tasks = [];

const addTask = (note) => {
  tasks.push({ note: note, status: "To Do" });
};

const changeStatus = (note, status) => {
  const task = tasks.find((task) => task.note === note);
  if (task) {
    task.status = status;
  }
};

const deleteTask = (note) => {
  const index = tasks.findIndex((task) => task.note === note);
  if (index !== -1) {
    tasks.splice(index, 1);
  }
};

const showTasks = () => {
  for (const task of tasks) {
    console.log(task.note + ": " + task.status);
  }
};

addTask("create a new practice task");
changeStatus("create a new practice task", "In Progress");
addTask("make a bed");
changeStatus("make a bed", "Done");
addTask("write a post");
addTask("Work");
addTask("Walk");
deleteTask("Sleep");
changeStatus("Work", "In Progress");

showTasks();
