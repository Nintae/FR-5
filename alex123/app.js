const statuses = [
  {
    TODO: 'To do',
    IN_PROGRESS: 'In progress',
    DONE: 'Done',
  },
];
const priorities = [
  {
    HIGH: 'high',
    LOW: 'low',
  },
];
const toDoList = [ 
	{name: 'create a post', status: statuses[0].IN_PROGRESS, priority: priorities[0].LOW}, 
  {name: 'test', status: statuses[0].DONE, priority: priorities[0].HIGH}, 
];

const addTask = (task) => {
  const objTask = toDoList.find(key => key.name === task);
  if (objTask) {
    console.log(`The task "${task}" exist`)
  } else {
    toDoList.push({ name: task, status: statuses[0].TODO, priority: priorities[0].LOW }); 
  }
}

const deleteTask = (task) => {
  const objTask = toDoList.find(key => key.name == task);
  if (objTask) {
    const numTask = toDoList.findIndex(key => key.name == task)
    toDoList.splice(numTask, 1);
  } else {
    console.log("Task is not exists")
  }
}

const changeTask = (task, newTask) => {
  const isIncluded = toDoList.find(key => key.name == task);
  if (isIncluded) {
    isIncluded.name = newTask;
  } else {
    console.log('change error')
  }
}

const changeStatus = (task, status) => {
  const objTask = toDoList.find(key => key.name == task);
  if (objTask) {
    const numTask = toDoList.findIndex(key => key.name == task)
    toDoList[numTask].status = status;
  } else {
    console.log("Task is not exists")
  }
}

const changePriority = (task, priority) => {
  const objTask = toDoList.find(key => key.name == task);
  if (objTask) {
    const numTask = toDoList.findIndex(key => key.name == task)
    toDoList[numTask].priority = priority;
  } else {
    console.log("Task is not exists")
  }
}

changeStatus('test', statuses[0].IN_PROGRESS)
addTask('play')
addTask('read')
addTask('go shoping')
changeTask('play', 'play Games')
changePriority('test',priorities[0].LOW)
changePriority('play Games',priorities[0].HIGH)

const showToDoList = () => {
  statuses.forEach(key => {
    for (const name in key) {
      let isTask = false;
      console.log(key[name] + ':')
      toDoList.forEach(user => {
        if (user.status == key[name]) {
          console.log('\t' + user.name + ' - ' + ' status: ' + user.priority)
          isTask = true
        }
      });
      if (isTask === false) {
        console.log("\t -")
      }
    }
  });
}
showToDoList();
console.log()

const showPriorityList = () => {
  priorities.forEach(key => {
    for (const val in key) {
      let isTask = false;
      console.log(key[val].toUpperCase() + ':')
      for (const name of toDoList) {
        if (name.priority == key[val]) {
          console.log('\t' + name.name + ' - ' + ' status: ' + name.status)
          isTask = true
        }
      }
    
      if (isTask === false) {
        console.log("\t -")
      }
    }
  });
}
showPriorityList();