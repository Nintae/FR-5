const STATUSES = {
  TODO: 'To do',
  IN_PROGRESS: 'In Progress',
  DONE: 'Done'
};


const PRIORITY = {
  LOW: 'Low',
  HIGH: 'High'
};


const WARNINGS = {
  TASKEXISTS : 'Такая задача существует!',
  ADDMESSAGE : 'Добавлена новая задача, можно поменять статус',
  DELETEMESSAGE : 'Задача удалена',
  CHANGEMESSAGE : 'Свойства объекта изменены'
};


const toDoList = [
  {name: 'create a post', status: STATUSES.IN_PROGRESS, priority: PRIORITY.LOW},
  {name: 'test', status: STATUSES.DONE, priority: PRIORITY.HIGH}
];


function isIncludeTask(task) {
  let result = false;
  toDoList.forEach(item => {
      switch (item.name) {
          case task:
              result = true;
              break;
      };
  });
  return result;
};


function addTask(task, status, priority = 'Low') {
  if (isIncludeTask(task)) {
      console.log(WARNINGS.TASKEXISTS);
  } else {
      const newProperty = {name: task, status: status, priority: priority};
      toDoList.push(newProperty);
      console.log(WARNINGS.ADDMESSAGE);
  };
};


function changeStatusPriority(task, status, priority = 'low') {
  const newProperty = {name: task, status: status, priority: priority};
  if (isIncludeTask(task)) {
    const taskItem = toDoList.find(item => item.name === task);
    taskItem.status = status;
    taskItem.priority = priority;
      console.log(WARNINGS.CHANGEMESSAGE);
  } else {
      toDoList.push(newProperty);
      console.log(WARNINGS.ADDMESSAGE);
  };
};


function deleteTask(task) {
  if (isIncludeTask(task)) {
      const taskIndex = toDoList.findIndex(item => item.name === task);
      toDoList.splice(taskIndex, 1);
      console.log(WARNINGS.DELETEMESSAGE);
  } else {
      console.log(WARNINGS.TASKEXISTS);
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