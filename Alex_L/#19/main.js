const toDo = "To Do";
const inProgress = "In Progress";
const done = "Done";

const toDolist = {
  "Утренняя гимнастика - йога": toDo,
  "Немного силовой - гиря": toDo,
  "Контрастный душ": inProgress,
  Завтрак: inProgress,
  "Много спать": "задача на удаление",
};

// changeStatus("Утренняя гимнастика - йога", done);
addTask("Сделать ТоDO на объектах");
deleteTask("Много спать");

showList();

function changeStatus(name, status) {
  toDolist[name] = status;
}

function addTask(name) {
  toDolist[name] = toDo;
}

function deleteTask(name) {
  delete toDolist[name];
}

function showList() {
  let noDone = 0;

  for (const name in toDolist) {
    if (toDolist[name] === toDo) {
      console.log(` "${name}" : ${toDolist[name]}`);
    }
  }
  console.log();
  for (const name in toDolist) {
    if (toDolist[name] === inProgress) {
      console.log(` "${name}" : ${toDolist[name]}`);
    }
  }

  for (const name in toDolist) {
    if (toDolist[name] === done) {
      console.log(` \n"${name}" : ${toDolist[name]}`);
      noDone = true;
    }
  }

  if (noDone == 0) {
    console.log("\n Nothing is Done");
  }
}
