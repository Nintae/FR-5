const STATUSES = {
    TODO: 'To Do',
    IN_PROGRESS: 'In Progress',
    DONE: 'Done',
}

const INDENT = '    '

const PRIORITIES = {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
}

const MESSAGES = {
    ERROR: {
        WRONG_STATUS: 'Incorrect status',
        WRONG_TASK_NAME: 'Task does not exist',
        WRONG_PRIORITY: 'Incorrect priority',
        TASK_EXIST(name) {
            return `task "${name}" already exist`
        },
    }, 
    SUCCESS: {
        NEW_TASK: 'New task created',
        DELETE_TASK: 'Task deleted',
        CHANGE_STATUS(name) {
            return `"${name}" status changed`
        },
    },
    OUTPUT: {
        NOTHING(status) {
            return `Nothing ${status}`
        }
    },
}



const list = [ 
    {name: 'create a post', status: STATUSES.IN_PROGRESS, priority: PRIORITIES.LOW}, 
    {name: 'test', status: STATUSES.DONE, priority: PRIORITIES.HIGH},
];

function findTaskIndex(name) {
    return list.findIndex(task => task.name === name)
}

function isCorrectStatus(status) {
    for (const STATUS in STATUSES) {
        if (status === STATUSES[STATUS]) {
            return true
        }
    }
    return false
}

function isCorrectPriority(priority) {
    for (const PRIORITY in PRIORITIES) {
        if (PRIORITIES[PRIORITY] === priority){
            return true
        }
    }
    return false
}
 
function changeStatus(name, status) {
    const taskIndex = findTaskIndex(name)
    if (taskIndex != -1) {
        if (!isCorrectStatus(status)) {
            console.log(MESSAGES.ERROR.WRONG_STATUS)
            return;
        }
        list[taskIndex].status = status
        console.log(MESSAGES.SUCCESS.CHANGE_STATUS(name))
        return;
    }
    console.log(MESSAGES.ERROR.WRONG_TASK_NAME)
}


function addTask(name, priority) {
    const taskIndex = findTaskIndex(name)
    if (taskIndex != -1) {
        console.log(MESSAGES.ERROR.TASK_EXIST(name))
        return;
    }
    if (!isCorrectPriority(priority)) {
        console.log(MESSAGES.ERROR.WRONG_PRIORITY)
        return;
    }
    list.push({"name": name, status: STATUSES.TODO, "priority": priority})
    console.log(MESSAGES.SUCCESS.NEW_TASK)
}

const deleteTask = (name) => {
    const taskIndex = findTaskIndex(name)
    if (taskIndex === -1) {
        console.log(MESSAGES.ERROR.WRONG_TASK_NAME)
        return;
    } 
    list.splice(taskIndex, 1)
    console.log(MESSAGES.SUCCESS.DELETE_TASK)
}


function filterByStatus(status) {
    return list.filter(task => task["status"] === status)
}

const filterByPriority = (priority, list) => {
    return list.filter(task => task["priority"] === priority)
}

function showPriority(priority, list) {
    console.log(`${INDENT}${priority}`)
    if (list.length === 0) {
        console.log(`${INDENT}${INDENT}-`)
        return;
    }
    for (const task of list) {
        console.log(`${INDENT}${INDENT}${task.name}`)
    }
}

function showCategory(status, list) {
    console.log(status)
    const lowPriorityList = filterByPriority(PRIORITIES.LOW, list)
    const mediumPriorityList = filterByPriority(PRIORITIES.MEDIUM, list)
    const highPriorityList = filterByPriority(PRIORITIES.HIGH, list)
    if (list.length === 0) {
        console.log(`${INDENT}-`)
        return;
    }
    if (status === STATUSES.DONE) {
        for (const task of list) {
            console.log(`${INDENT}${task.name}`)
        }
        return;
    }
    let index = 0
    const prioritiesList = [lowPriorityList, mediumPriorityList, highPriorityList]
    for (const PRIORITY in PRIORITIES) {
        showPriority(PRIORITIES[PRIORITY], prioritiesList[index])
        index++
    }
}

const showList = () => {
    const tasksToDo = filterByStatus(STATUSES.TODO)
    const tasksInProgress = filterByStatus(STATUSES.IN_PROGRESS)
    const tasksDone = filterByStatus(STATUSES.DONE)
    const tasksList = [tasksToDo, tasksInProgress, tasksDone]
    let index = 0
    for (const STATUS in STATUSES) {
        showCategory(STATUSES[STATUS], tasksList[index])
        index++
    }
    console.log()
}

changeStatus('create a post', STATUSES.DONE)
addTask('have a walk', PRIORITIES.LOW); 
showList()

deleteTask('create post');
deleteTask('test') 
showList(); 