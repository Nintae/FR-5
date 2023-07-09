const taskStatus = {TODO: 'To Do', IN_PROGRESS:'In progress', DONE: 'Done'};

const list = [
  {name: 'clean house', status: taskStatus.TODO},
  {name: 'play basket', status: taskStatus.TODO},
];

function addToList(name, status = taskStatus.TODO) {
  list.push({name, status});
};

function deleteTask(name) {
  const findIndexToDelete = list.findIndex(list => list.name === name);
  list.splice(findIndexToDelete, 1);
};

function changeTaskStatus(name, status) {
  const findIndexToChange = list.findIndex(list => list.name === name);
  list[findIndexToChange].status = status;
};

function showTask() {
  const taskInProgress = list.filter((name) => name.status === 'In Progress');
  console.log(taskInProgress);
  const taskToDo = list.filter((name) => name.status === 'To do');
  console.log(taskToDo);
  const taskDone = list.filter((name) => name.status === 'Done');
  console.log(taskDone);
};

showTask();