const list = [ 
	{name: 'create a post', status: 'In progress', priority: 'low'}, 
  {name: 'test', status: 'Done', priority: 'high'} 
];

const statuses = [
  {status: 'Done'},
  {status: 'In progress'},
  {status: 'To Do'}
]

const priorities = {
  low: 'low',
  normal: 'normal',
  high: 'high'
}

function  addTaskInList(taskName) {
  for (let task of list) {
    if (list.find(taskInList => taskName === taskInList.name)) {
      console.log('Такая задача уже существует')
      break
    } else {
      list.unshift( {
            name : taskName,
            status: statuses[2].status,
            priority: priorities.normal
      } )
      break
    }
  }
}

function deleteTask(taskName) {
  for (let task of list) {
    if (task.name === taskName) {
      list.splice(list.indexOf(task), 1)
      break
    } else if (!list.find(taskInList => taskInList.name === taskName)) {
      console.log('Такой задачи не сущесвует Delete')
      break
    }
  }
}
  
function changeTaskStatus(taskName, taskStatus) {
  for (let task of list) {
    if (task.name === taskName) {
      task.status = taskStatus
      break
    }
    if (!list.find(taskInList => taskInList.name === taskName)) {
      console.log('Такой задачи не существует Status')
      break
    }
  }
}

function changeTaskPriority(taskName, taskPriority) {
  for (let task of list) {
    if (task.name === taskName) {
      task.priority = taskPriority
      break
    }
    if (!list.find(taskInList => taskInList.name === taskName)) {
      console.log('Такой задачи не существует Pririty')
      break
    }
  }
}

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


  console.log('test')