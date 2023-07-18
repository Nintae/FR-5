const toDoList = ['Планирование', 'Занятие спортом', 'Завтрак', 'Обед', 'Ужин', 'Чтение', 'Учение'];

function addTask(task) {
  toDoList.unshift(task);
}

function delTask(task) {
  let index = toDoList.indexOf(task); // 5
  if (index !== -1) {
    toDoList.splice(index, 1);
  } else {
    console.log("Задача не найдена");
  }
}

function showTask() {
  for (const task of toDoList) {
    console.log(task);
  }
}

delTask('Чтение'); // удаление задачи
addTask('Пробуждение'); // добавление задачи
showTask();