const list = {};

function addTask(task, status) {
  list[task] = status;
}
function changeStatus(task, status) {
  list[task] = status;
}
function deleteTask(task) {
  delete list[task];
}
function showList() {
  let myString = JSON.stringify(list);
  console.log(myString);
}
addTask('купить хлеб', 'done');
addTask('разбудить ребенка', 'done');
changeStatus('create todo', 'inProgress');
deleteTask('купить наушники');
showList();
