const list = {};
let statusOne = 'done';
let statusTwo = 'inProgress';
let statusThree = 'ToDo';
function addTask(task, status) {
  list[task] = status;
}
function changeStatus(task, status) {
  if (list[task] !== undefined) {
    list[task] = status;
  } else {
    console.log('задача не существует');
  }
}
function deleteTask(task) {
  delete list[task];
}
function showList(task) {
  // let myString = JSON.stringify(list);
  // console.log(myString);
  for (task in list) {
    if (list[task] === statusOne) {
      console.log(`${statusOne}: ${task}`);
    }
  }
  for (task in list) {
    if (list[task] === statusTwo) {
      console.log(`${statusTwo}: ${task}`);
    }
  }

  for (task in list) {
    if (list[task] === statusThree) {
      console.log(`${statusThree}: ${task}`);
    }
  }
}
addTask('купить хлеб', statusOne);
addTask('разбудить ребенка', statusOne);
addTask('write post', statusThree);
addTask('wtf', statusOne);

changeStatus('write post', statusTwo);
deleteTask('купить наушники');
showList();
