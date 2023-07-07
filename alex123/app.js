const statuses = {
  TODO: 'To do',
  IN_PROGRESS: 'In progress',
  DONE: 'Done',
}
const priorities = {
  HIGH: 'high',
  LOW: 'low',
}

const toDoList = [ 
	{name: 'create a post', status: statuses.IN_PROGRESS, priority: priorities.LOW}, 
  {name: 'test', status: statuses.DONE, priority: priorities.HIGH}, 
];

const addTask = (task) => {

  const objTask = toDoList.find(key => key.name === task);
  if (objTask == undefined || objTask.name != task) {
    toDoList.push({ name: task, status: statuses.TODO, priority: priorities.LOW }); 
    return
  } else {
    console.log(`The task "${task}" exist`)
  }
}

const addTask2 = (task) => {
  let isIncl = false;
  for (const key of toDoList) {
    if (key.name == task) {
      console.log(`The task "${task}" exist`)
      isIncl = true;
    } 
  }
  if (isIncl == false) {
    toDoList.push({ name: task, status: statuses.TODO, priority: priorities.LOW }); 
  }
}

const deleteTask = (task) => {
  let isTask = false;
  for (let i = 0; i < toDoList.length; i++) {
    if (toDoList[i].name == task) {
      toDoList.splice(i, 1);
      isTask = true;
      return;
    } 
  }
  if (isTask === false) {
      console.log("Task is not exists")
  }
}

const changeTask = (task, newTask) => {
  
  const isIncluded = toDoList.find(key => key.name == task);
  
  if (isIncluded != undefined && isIncluded.name == task) {
    isIncluded.name = newTask;
  } else {
    console.log('change error')
  }
}

const changeStatus = (task, status) => {
  let isTask = false;
  for (let i = 0; i < toDoList.length; i++) {
    if (toDoList[i].name == task) {
      toDoList[i].status = status;
      isTask = true;
      return;
    } 
  }
  if (isTask === false) {
      console.log("Task is not exists")
  }
}

const changePriority = (task, priority) => {
  let isTask = false;
  for (let i = 0; i < toDoList.length; i++) {
    if (toDoList[i].name == task) {
      toDoList[i].priority = priority;
      isTask = true;
      return;
    } 
  }
  if (isTask === false) {
      console.log("Task is not exists")
  }
}

const showToDoList = () => {
  for (const key in statuses) {
    let isTask = false;

    console.log(statuses[key] + ':')

    for (const name of toDoList) {
      if (name.status == statuses[key]) {
        console.log('\t' + name.name + ' - ' + ' priority: ' + name.priority)
        isTask = true
      }
    }
    if (isTask === false) {
        console.log("\t -")
      }
  }
}
addTask('play')
addTask('read')
addTask('go shoping')
changeTask('play', 'play Games')
showToDoList();

console.log();

const showPriorityList = () => {
  for (const key in priorities) {
    let isTask = false;

    console.log(priorities[key].toUpperCase() + ':')

    for (const name of toDoList) {
      if (name.priority == priorities[key]) {
        console.log('\t' + name.name + ' - ' + ' status: ' + name.status)
        isTask = true
      }
    }
    if (isTask === false) {
        console.log("\t -")
      }
  }
}
changePriority('play Games', priorities.HIGH)

showPriorityList();

console.log();
const showToDoList2 = () => {
  for (const key in statuses) {
    let isTask = false;

    console.log(statuses[key] + ':')

    toDoList.forEach(user => {
      if (user.status == statuses[key]) {
        console.log('\t' + user.name + ' - ' + ' status: ' + user.priority)
        isTask = true
      }
    });
    if (isTask === false) {
        console.log("\t -")
    }
  }
}
showToDoList2();