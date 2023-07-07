const MESSEGES = {
  addedTask: 'Задача добавлена',
  taskExist: 'Задача уже существует',
  deletedTask: 'Задача удалена',
  notFoundTask: 'Задача не найдена',
  updatedTask: 'Задача обновлена'
}

console.log('Исходный список дел:\n')

const list = [
  {title: 'write a post', status: 'To do', priority: 'low'},
  {title: 'buy a plane ticket', status: 'Done', priority: 'high'},
  {title: 'go to the store', status: 'In Progress', priority: 'mid'},
  {title: 'meet a partner', status: 'Done', priority: 'high'},
  {title: 'call the hotel', status: 'In Progress', priority: 'mid'}
];

function showList() {
  list.forEach(task => console.log(`Title: ${task.title}\t Status: ${task.status}\t Priority: ${task.priority}`))
};

showList();

// Находим задачу
function findTask(title) {
  const task = list.find(task => task.title === title);
  return task
};

// Возвращаем индекс задачи в массиве
function returnIndex(title) {
  const taskIndex = list.findIndex(task => task.title === title);
  return taskIndex
};

// Проверка существует ли задача?
function isTask(title) {
  const task = findTask(title);

  if (task) {
    return true
  }
  else {
    return false
  }
};

function addTask(title, status, priority) {
  if (isTask(title)) {
    console.log(`${MESSEGES.taskExist}. Title: ${title}`)
  } else {
    let task = list.push({title: title, status: status, priority: priority}); // возвращается номер позиции в массиве = 6
    task --;                                                                  // уменьшаем на 1 для индекса и вывода в консоль наименования
    console.log(`\n${MESSEGES.addedTask}. Title: ${list[task].title}\n`)
  }
};

addTask('send a letter', 'to do', 'mid');
showList();

function deleteTask(title) {
  if (isTask(title)) {
    index = returnIndex(title);
    
    console.log(`\n${MESSEGES.deletedTask}. Title: ${list[index].title}\n`)
    
    list.splice(returnIndex(title), 1);

  } else {
    console.log(`\n${MESSEGES.notFoundTask}. Title: ${title}\n`)
  }
};

deleteTask('buy a plane ticket');
showList();

function updateTask(title, status, priority) {
  if (isTask(title)) {
    const index = returnIndex(title);
    list[index].status = status;
    list[index].priority = priority;

    console.log(`\n${MESSEGES.updatedTask}. Title: ${title}\n`)
  } else {
    console.log(`\n${MESSEGES.notFoundTask}. Title: ${title}\n`)
  }
};

updateTask('send a letter', 'In progress', 'low');

showList();
