const list = {};
let statusOne = 'done';
let statusTwo = 'inProgress';
let statusThree = 'ToDo';
function addTask(task, status) {
  list[task] = status;
}
function changeStatus(task, status) {
  list[task] = status;
}
function deleteTask(task) {
  delete list[task];
}
function showList(name, status) {
  // let myString = JSON.stringify(list);
  // console.log(myString);
  list[name] = status;
  for (name in list) {
    if (list[name] === statusOne) {
      console.log(`${statusOne}: ${name}`);
    }
    if (list[name] === statusTwo) {
      console.log(`${statusTwo}: ${name}`);
    }
    if (list[name] === statusThree) {
      console.log(`${statusThree}: ${name}`);
    }
  }
}
addTask('купить хлеб', 'done');
addTask('разбудить ребенка', 'done');
changeStatus('create todo', 'inProgress');
deleteTask('купить наушники');
showList();
