const tasksList = {}

function isTaskInList(taskName) {
    return taskName in tasksList
}

function addTask(taskName) {
    tasksList[taskName] = 'To Do'
}

function changeStatus(taskName, newStatus) {
    isTaskInList(taskName) ? tasksList[taskName] = newStatus : console.log('Wrong task name')
}

function deleteTask(taskName) {
    isTaskInList(taskName) ? delete tasksList[taskName] : console.log('Wrong task name')
}

function simpleShowList() {
    let todoCounter = 0
    let inProgressCounter = 0
    let doneCounter = 0
    for (const task in tasksList) {
        if (tasksList[task] === 'To Do') {
            console.log(`${task}: ${tasksList[task]}`)
            todoCounter++
        }
    }
    for (const task in tasksList) {
        if (tasksList[task] === 'In Progress') {
            console.log(`${task}: ${tasksList[task]}`)
            inProgressCounter++
        }
    }
    for (const task in tasksList) {
        if (tasksList[task] === 'Done') {
            console.log(`${task}: ${tasksList[task]}`)
            doneCounter++
        }
    }
    todoCounter === 0 ? console.log('Nothing To Do') : ''
    inProgressCounter === 0 ? console.log('Nothing In Progress') : ''
    doneCounter === 0 ? console.log('Nothing is Done') : ''
}

function showList() {
    let todoOutput = 'To do:'
    let inProgressOutput = 'In Progress:'
    let doneOutput = 'Done:'
    for (const task in tasksList) {
        if (tasksList[task] === 'To Do') {
            todoOutput += `\n\t${task}`
        }
        else if (tasksList[task] === 'In Progress') {
            inProgressOutput += `\n\t${task}`
        }
        else if (tasksList[task] === 'Done') {
            doneOutput += `\n\t${task}`
        } 
        else {
            console.log(task + ' has incorrect status')
        }
    }
    if (todoOutput === 'To do:') {
        todoOutput += '\n\t-'
    }
    if (inProgressOutput === 'In Progress:') {
        inProgressOutput += '\n\t-'
    }
    if (doneOutput === 'Done:') {
        doneOutput += '\n\t-'
    }
    console.log(todoOutput)
    console.log(inProgressOutput)
    console.log(doneOutput)
}

addTask('Walk with dog')
addTask('Write new program')
changeStatus('Write new program', 'In Progress')
addTask('go to the gym')
console.log()
simpleShowList()
console.log()
changeStatus('Write new program', 'Done')
addTask('take shower')
changeStatus('take shower', 'In Progress')
console.log()
showList()
console.log()
deleteTask('Write new program')
deleteTask('Write new Program')
console.log()
simpleShowList()
console.log()
showList()