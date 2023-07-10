let toDoList = ['Планирование', 'Занятие спортом', 'Завтрак', 'Обед', 'Ужин', 'Чтение', 'Учение'];

function addNewTask(task) {
  toDoList.unshift(task);
}

function deleteTask(task) {
  let index = toDoList.indexOf(task);
  if (index !== -1) {
    toDoList.splice(index, 1);
  } else {
    console.log("Задача не найдена");
  }
}

function log() {
  for (const task of toDoList) {
    console.log(task);
  }
}

deleteTask('Чтение'); // удаление задачи 'Чтение'
addNewTask('Пробуждение');
log();