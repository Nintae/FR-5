const toDoList = [
  "простнуться - улыбнуться",
  "потянуться - размянуться",
  "позавтракать",
  "посмотреть youtube",
  "изучить материал 24 занятия",
];

addToStart("в начале");
addToEnd("отдохнуть");

deleteTask("посмотреть youtube");

showList();

function addToStart(task) {
  toDoList.unshift(task);
}

function addToEnd(task) {
  toDoList.push(task);
}

function deleteTask(task) {
  let a = false;
  for (let i = 0; i < toDoList.length; i++) {
    if (toDoList[i] === task) {
      toDoList.splice(i, 1);
      a = true;
      return;
    }
  }
  if (a == false) {
    console.log("Задача на удаление не найдена");
    return;
  }
}

function showList() {
  for (const task of toDoList) {
    console.log(task);
  }
}
