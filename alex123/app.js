const TODO = 'To Do';
const DONE = 'Done';
const IN_PROGRESS = 'In Progress';

const list = {
  'create a new task': IN_PROGRESS, 
  'make a bed': DONE, 
  'write a post': TODO,
}
const addTask = (task) => {
  if (!(list[task])) {
    list[task] = TODO;
  } else {
    console.log(task + ': THIS TASK ALREADY EXISTS')
  }
  
}
const changeStatus = (task, status) => {
  if (task in list) {
    list[task] = status;
  } else {
    console.log('ERROR')
  }
  
}
const deleteTask = (task) => {
  if (task in list) {
    delete list[task];
  } else {
    console.log('ERROR - task is not exists')
  }
}
// как сделать на одном цикле?
const showList = () => {
  let todoFound = false;
  console.log(TODO + ':');
  for (const key in list) {
    if (list[key] == TODO) {
      console.log('\t"' + key + '"')
      todoFound = true;
    } 
  }
  if (!todoFound) {
    console.log("\t-" + ' no tasks');
  }

  let inProgFound = false;
  console.log(IN_PROGRESS + ':');
  for (const key in list) {
    if (list[key] == IN_PROGRESS) {
      console.log('\t"' + key + '"')
      inProgFound = true;
    }
  }
  if (!inProgFound) {
    console.log("\t-" + ' no tasks');
  }

  console.log(DONE + ':');
  let doneFound = false;
  for (const key in list) {
    if (list[key] === DONE) {
      console.log('\t"' + key + '"')
      doneFound = true;
      
    }
  }

  if (!doneFound) {
    console.log("\t-");
  }

}

addTask('go to the park')
addTask('play video games')
addTask('have a walk');

changeStatus('have a walk', DONE)
changeStatus('play video games', IN_PROGRESS)

deleteTask('have a walk');
deleteTask('make a bed');

showList();
