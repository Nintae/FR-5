const toDo = "To Do";
const inProgress = "In Progress";
const done = "Done";

const toDolist = {
  "Утренняя гимнастика - йога": inProgress,
  "Немного силовой - гиря": toDo,
  "Контрастный душ": toDo,
  Завтрак: toDo,
  "Много спать": "задача на удаление",
};

// changeStatus("Утренняя гимнастика - йога", done);
changeStatus("Немного силовой - гиря", inProgress);
addTask("Сделать ТоDO на объектах");
deleteTask("Много спать");
showListPro();

function changeStatus(name, status) {
  toDolist[name] = status;
}

function addTask(name) {
  toDolist[name] = toDo;
}

function deleteTask(name) {
  delete toDolist[name];
}

function showListPro() {
  let ToDo = "To Do: \n ";
  let InProgress = "In Progress: \n ";
  let Done = "Done: \n";

  let noDone = 0;
  for (const name in toDolist) {
    if (toDolist[name] === toDo) {
      ToDo += `\t"${name}"` + "\n";
    }
  }
  for (const name in toDolist) {
    if (toDolist[name] === inProgress) {
      InProgress += `\t"${name}"` + "\n";
    }
  }
  for (const name in toDolist) {
    if (toDolist[name] === done) {
      Done += `\t"${name}"` + "\n";
      noDone = true;
    }
  }
  if (noDone == 0) {
    Done += "\t-";
  }
  console.log(ToDo + "\n" + InProgress + "\n" + Done + "\n");
}
