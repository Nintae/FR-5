DONE = "Done"
IN_PROGRESS = "In Progress"
TO_DO = "To Do"
IDENT = "    "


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


function showStatus(status) {
  for (task in toDoList)  {
    if (toDoList[task] === status) {
      if (status === DONE) {
        console.log(`"${task}" is ${DONE}`)
      } else {
        console.log(`${task}: ${toDoList[task]}`)
      }
    }
  }
}


function showList() {
  showStatus(TO_DO)
  console.log()
  showStatus(IN_PROGRESS)
  console.log()
  showStatus(DONE)
}


function showAdvancedStatus(status) {
  let isEmpty = true  
  console.log(`${status}:`)  
  for (task in toDoList)  {
    if (toDoList[task] === status) {
      console.log(`${IDENT}"${task}"`)
      isEmpty = false
    }
  }
  if (isEmpty) {
    console.log(`${IDENT}-`)
  }
}

function showAdvancedList() {
  showAdvancedStatus(TO_DO)
  showAdvancedStatus(IN_PROGRESS)
  showAdvancedStatus(DONE)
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
showAdvancedList()

