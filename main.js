const list = {
  "write a post":       "To do",
  "buy a plane ticket": "Done",
  "go to the store":    "In Progress",
  "meet a partner":     "In Progress",
  "call the hotel":     "In Progress"
};

const showList = () => console.log(list);

const addTask = (task, status) => list[task] = status;

const changeStatus = (task, status) => list[task] = status;

const deleteTask = (task) => delete list[task];

showList();

console.log("\n Добавляем задачу: \n")
addTask("have a walk", "To do");

showList();

console.log("\n  Изменяем статус задачи:\n")
changeStatus("have a walk", "Done");

showList();

console.log("\n Удаляем задачу: \n")
deleteTask("have a walk");

showList();
