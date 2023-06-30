DONE = "Done"
IN_PROGRESS = "In Progress"
TO_DO = "To Do"
IDENT = "    "
ADVANCED = true


function changeStatus(task, status) {
  if (task in toDoList) {
    toDoList[task] = status
  } else {
    console.log(`Task "${task}" is absent in ToDo list`)
  }
}


function addTask(task) {
  if (!(task in toDoList)) {
    toDoList[task] = TO_DO
  }
}


function deleteTask(task) {
  if (task in toDoList) {
    delete(toDoList[task])
  } else {
    console.log(`Task "${task}" is absent in ToDo list`)
  }
}


function showStatus(status, isAdvanced) {
  let isEmpty = true
  if (isAdvanced) console.log(`${status}:`)
  for (task in toDoList)  {
    if (toDoList[task] === status) {
      console.log(isAdvanced ? `${IDENT}"${task}"` : `${task}: ${toDoList[task]}`)
      isEmpty = false
    }
  }
  if (isEmpty) {
    console.log(isAdvanced ? `${IDENT}-` : `Nothing is ${status}`)
  }
  if (!isAdvanced) console.log()
}

function showList(isAdvanced=false) {
  showStatus(TO_DO, isAdvanced)
  showStatus(IN_PROGRESS, isAdvanced)
  showStatus(DONE, isAdvanced)
}


const toDoList = {
  "Get Up": DONE,
  "Make breakfast": DONE,
  "Study in Strada": IN_PROGRESS,
  "Go to work": TO_DO,
};

changeStatus("Study in Strada", DONE)
addTask("Have a walk")
addTask("Be HAPPY")
changeStatus("Be HAPPY", IN_PROGRESS)
deleteTask('Go to work')
showList()
console.log()
showList(ADVANCED)

