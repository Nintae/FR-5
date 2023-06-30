const list = {
	'create a new task': 'In Progress', 
	'make a bed': 'Done', 
  'write a post': 'To Do',
}
function addTask(task) {
  list[task] = 'To Do';
}
function changeStatus(task, status) {
  list[task] = status;
}
function deleteTask(task) {
  delete list[task];
}
function showList() {
  console.log('To Do:');
  for (const key in list) {
    if (list[key] == 'To Do') {
      console.log('\t"' + key + '"')
    }
  }
  console.log('In Progress:');
  for (const key in list) {
    if (list[key] == 'In Progress') {
      console.log('\t"' + key + '"')
    }
  }
  console.log('Done:');
  let doneFound = false;
  for (const key in list) {
    if (list[key] === 'Done') {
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

changeStatus('have a walk', 'Done')
changeStatus('play video games', 'In Progress')

deleteTask('have a walk');
deleteTask('make a bed');

showList();