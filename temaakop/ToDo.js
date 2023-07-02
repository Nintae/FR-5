const list = {
    
}

function addTask(task) {
    list[task] = 'To Do'
}

function changeStatus(task, status) {
    if (task in list) {
        list[task] = status 
    } else {
        console.log('Use addTask')
    }
}

function deleteTask(task) {
    delete list[task]
}

function showList() {
    console.log('To Do:')
    for (let key in list) {
        if (list[key] === 'To Do') console.log(key)
    }
    console.log('In progress:')
    for (let key in list) {
        if (list[key] === 'In progress') console.log(key)
    }
    console.log('Done:')
    for (let key in list) {
        if (list[key] === 'Done') console.log(key)
    }
}

addTask("create a new practice task")
addTask('make a bed')
addTask('write a post')
addTask('Test on delete')

deleteTask('Test on delete')

changeStatus('make a bed', 'To Do')
changeStatus('write a post', 'In progress')
changeStatus('create a new practice task', 'Done')

showList()

console.log(list)