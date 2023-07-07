const STATUS_ONE = 'In Progress';
const STATUS_TWO = 'Done';
const STATUS_THREE = 'To Do';

const list = [
  { name: 'create a post', status: STATUS_ONE },
  { name: 'test', status: STATUS_TWO },
  { name: 'Learn something', status: STATUS_THREE },
];

function changeStatus(task, statusNew) {
  let position = list.findIndex((number) => number.name === task);
  if (position !== -1) {
    list[position].status = statusNew;
  } else console.log('Такой задачи нет в списке');
}

function addTask(task) {
  let position = list.findIndex((number) => number.name === task);
  if (position === -1) {
    list.unshift({ name: task, status: STATUS_TWO });
  } else console.log('Такая задача уже есть в списке');
}

function deleteTask(task) {
  let position = list.findIndex((number) => number.name === task);
  if (position !== -1) {
    list.splice(position, 1);
  } else console.log('Такой задачи нет в списке');
}

function showList() {
  let statusOneCount = '';
  let statusTwoCount = '';
  let statusThreeCount = '';
  for (const task of list) {
    if (task.status === STATUS_ONE) {
      statusOneCount = statusOneCount + '\n' + '"' + task.name + '"';
    } else if (task.status === STATUS_TWO) {
      statusTwoCount = statusTwoCount + '\n' + '"' + task.name + '"';
    } else if (task.status === STATUS_THREE) {
      statusThreeCount = statusThreeCount + '\n' + '"' + task.name + '"';
    }
  }
  if (statusOneCount === '') {
    statusOneCount = '\n-';
  }
  if (statusTwoCount === '') {
    statusTwoCount = '\n-';
  }
  if (statusThreeCount === '') {
    statusThreeCount = '\n-';
  }
  console.log(`   ${STATUS_ONE}: ${statusOneCount}
    ${STATUS_TWO}: ${statusTwoCount}
    ${STATUS_THREE}: ${statusThreeCount}`);
}

console.log(list);
changeStatus('test', STATUS_ONE);
addTask('create TODO');
addTask('create TODOS');
deleteTask('create a post');
console.log(list);
showList();
