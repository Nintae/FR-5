const STATUSES = {
  TODO: 'To do',
  IN_PROGRESS: 'In Progress',
  DONE: 'Done'
};


const PRIORITY = {
  LOW: 'Low',
  HIGH: 'High'
};


const MESSAGES = {
  TASKEXISTS : 'Такая задача существует!',
  ADDEDNEWTASK : 'Добавлена новая задача, можно поменять статус',
  TASKDELETED : 'Задача удалена',
  OBJECTCHANGED : 'Свойства объекта изменены'
};


const toDoList = [
  {name: 'create a post', status: STATUSES.IN_PROGRESS, priority: PRIORITY.LOW},
  {name: 'test', status: STATUSES.DONE, priority: PRIORITY.HIGH}
];


function isIncludeTask(task) {
  const foundTask = toDoList.find(item => item.name === task);
  return foundTask !== undefined;
};


function addTask(task, status, priority = 'Low') {
  if (isIncludeTask(task)) {
      console.log(MESSAGES.TASKEXISTS);
  } else {
      const newProperty = {name: task, status, priority };
      toDoList.push(newProperty);
      console.log(MESSAGES.ADDEDNEWTASK);
  };
};


function deleteTask(task) {
  if (isIncludeTask(task)) {
      const taskIndex = toDoList.findIndex(item => item.name === task);
      toDoList.splice(taskIndex, 1);
      console.log(MESSAGES.TASKDELETED);
  } else {
      console.log(MESSAGES.TASKEXISTS);
  };
};


function changeStatusPriority(task, status, priority = 'low') {
  const newTask = {name: task, status, priority };
  if (isIncludeTask(task)) {
    const taskItem = toDoList.find(item => item.name === task);
    taskItem.status = status;
    taskItem.priority = priority;
      console.log(MESSAGES.OBJECTCHANGED);
  } else {
      toDoList.push(newTask);
      console.log(MESSAGES.ADDEDNEWTASK);
  };
};


function showTask(status) {
  let isTaskWithStatus = false;
  const todoResult = toDoList.filter(item => item.status === STATUSES[key]);
  todoResult.forEach(item => {
    console.log(`\t"${item.name}"`);
    isTaskWithStatus = true;
  });
  if (!isTaskWithStatus) {
    console.log(`\tNothing is "${status}"`);
  };
};


function showList() {
  for (key in STATUSES) {
      console.log(STATUSES[key] + ':');
      showTask(STATUSES[key]);
  };
};


addTask('пробежаться', STATUSES.TODO);
addTask('test', STATUSES.DONE, PRIORITY.HIGH);
changeStatusPriority('сделать todo на массивах ', STATUSES.DONE, PRIORITY.HIGH);
changeStatusPriority('пробежаться', STATUSES.DONE);
addTask('тест add/del', STATUSES.IN_PROGRESS);
deleteTask('тест add/del');
showList();