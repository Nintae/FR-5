const list = [ 
	{name: 'написать пост', status: 'In progress', priority: 'low'}, 
  {name: 'тест', status: 'Done', priority: 'high'},
  {name: 'заправить кровать', status: 'ToDo', priority: 'high'} 
];


const statuses = [
  {status: 'Done'},
  {status: 'In progress'},
  {status: 'To Do'}
];


let {status = 'In progress', priority = 'low'} = list;

const STATUS = {
  DONE: 'Done',
  IN_PROGRESS: 'In progress',
  TO_DO: 'ToDo',
}


function addTask(task, state, prior) {
  if (list.name === task) {
    console.log('Такая задача уже существует');
  } else { 
    list.push({name:task, status:state, priority:prior});
}};


function deletedTask(task) {
  let index = list.findIndex(item => item.name == task);
  list.splice(index, 1);
};

deletedTask('заправить кровать');


function changeStatus(task, state) {
  let index = list.findIndex(item => item.name == task);
  list[index].status=state;
  // console.log(list);
}
changeStatus('тест', 'ToDO')



function showList() {
  statuses.forEach(statuses => {
    let counter = false
    console.log(statuses.status + ':')
    list.forEach(task => {
      if (task.status === statuses.status) {
          console.log(`Name: ${task.name} Priority: ${task.priority}`)
          counter = true
        }
      })
      if (!counter) {
        console.log('-')
      }
  })
  }

addTask('уборка', 'ToDo', 'low');
console.log(list);
deletedTask('заправить кровать');
changeStatus('тест', 'ToDo')
// console.log(list);

showList();
