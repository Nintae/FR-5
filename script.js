console.log("Fill out your ToDo list.\nAvailable statuses:To Do, Done, In Progress.");

const list = {};

function addTask(task) {
  list[task] = "To Do";
}

function changeStatus(task, status) {
  if (list[task]) {
    if (status === "Done" || status === "In Progress" || status === "To Do") {
      list[task] = status;
    } else {
      return "Invalid status";
    }
  } else {
    return "First add task.";
  }
}

function deleteTask(task) {
  if (list[task]) {
    delete list[task];
    console.log(`task:${task} have been deleted`);
  } else {
    return "nothing delete";
  }
}

function showList() {
  ["To Do", "In Progress", "Done"].forEach((v, i) => {
    console.log(`${v}:\n`);
    let k = 0;
    for (task in list) {
      if (list[task] === v) {
        console.log(task);
        k++;
      }
    }
    if (!k) console.log("-");
  });
}

addTask("hui");
addTask("piz");
addTask("zip");
changeStatus("piz", "Done");
changeStatus("zip", "fdsd");
showList();
