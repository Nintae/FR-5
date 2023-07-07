const list = [];
const EXIST_MSG = 'This task is already exist';
const EMPTY_LIST_MSG = 'No task with this status';
const NO_TASK_MSG = 'There is no task with this number';

const statuses = {
  todo: 'To Do',
  inProgress: 'In Progress',
  done: 'Done',
}

const indexer = (status) => {
  let index = 1;
  list.forEach((task) => {
    if(task.status === status){
      task.id = index;
      index ++;
    }
  })
}

const capitalize = (str) => {
  return str[0].toUpperCase() + str.slice(1,)
}

const isExist = (task) => {
  let isExist = false;
  let result;
  list.forEach(el => {
    if(el.name === task) {
      console.log(EXIST_MSG);
      isExist = true;
    }
  })

  isExist === true?
    result = true:
    result = false
  
  return result;

}

const isRemovable = (taskList,id) => {
  let checkableList =  list.filter(task => task.status === taskList)
  if (checkableList.length < id || id < 1){
    console.log(NO_TASK_MSG);
    return false;
  }
  return true;
}

const addTask = (task, priority = 'low', status = 'To Do') => {
  
  if (isExist(task)) return;

  let listByStatus = list.filter(task => task.status === status)
  listByStatus.length === 0?
    id = 1:
    id = listByStatus[listByStatus.length - 1].id + 1 ;
  
  list.push({
    name:task.toLowerCase(),
    status:status,
    priority:priority,
    id:id
  })
}

const removeTask = (taskList, id) => {
  if (!isRemovable(taskList, id)) return;


  list.forEach(task => {
    if(task.status === taskList && task.id === id){
      list.splice(id - 1, 1)
    }
    indexer(task.status)
  })
}

const changeStatus = (taskList, id, status) => {
  list.forEach(task => {
    if (task.status === taskList && task.id === id){
      task.status = status;
    }
  })
  indexer(status)
}

const changePriority = (taskList, id, priority) => {
  list.forEach(task => {
    if (task.status === taskList && task.id === id){
      task.priority = priority;
    }
  })
}

const showList = () =>{
  let marker
  for (stat in statuses){
    let isEmpty = true
    console.log(`\n${statuses[stat]}:\n`);
    list.forEach(task => {
      if (task.status === statuses[stat]){
        isEmpty = false
        task.priority === 'high'?
          marker = '!':
          marker = ' '
  
        console.log(`  ${marker} ${task.id}. ${capitalize(task.name)}`);
      }
    })
    if (isEmpty){
      console.log(`    ${EMPTY_LIST_MSG}\n`);
    }
  }
}



addTask('Task with To Do status');
addTask('Remove this task');
removeTask('To Do', 2)


addTask('Task with Done status')
changeStatus('To Do',  2, 'Done');

addTask('Task with High priority');
changePriority('To Do', 3, 'high')

showList()
