const STATUSES = {
  TO_DO: "To Do",
  DONE: "Done",
  IN_PROGRESS: "In_Progress",
};

const PRIORITY = {
  HIGH: "High",
  MEDIUM: "Medium",
  LOW: "Low",
};

const todoList = [
  { Task: "Выйти погулять", status: STATUSES.TO_DO, priority: PRIORITY.MEDIUM },
  {
    Task: "Купить корм для кошки",
    status: STATUSES.IN_PROGRESS,
    priority: PRIORITY.HIGH,
  },
  { Task: "Cходить в кино", status: STATUSES.TO_DO, priority: PRIORITY.LOW },
  {
    Task: "Потренировать код",
    status: STATUSES.IN_PROGRESS,
    priority: PRIORITY.HIGH,
  },
];

function addTask(newTask, newStatus, newPriority) {
  todoList.push({ Task: newTask, status: newStatus, priority: newPriority });
}

function showTask() {
  for (const list of todoList) {
    console.log(list);
  }
}

function deleteTask(deleteElement) {
  let elementDelete = todoList.findIndex(
    (element) => element.Task === deleteElement
  );

  todoList.splice(elementDelete, 1);
}

function changeTaskStatus(Task, status) {
  let findStatus = todoList.find((element) => element.Task === Task);
  findStatus.status = status;
}

addTask("Пойти покурить со слоном в ванне", STATUSES.TO_DO, PRIORITY.MEDIUM);
deleteTask("Cходить в кино");
changeTaskStatus("Купить корм для кошки", STATUSES.DONE);
showTask();
