const STATUSES = {
    TO_DO: { name: 'To do', no_tasks_error: 'Nothing to do' },
    IN_PROGRESS: { name: 'In progress', no_tasks_error: 'Nothing is in progress' },
    DONE: { name: 'Done', no_tasks_error: 'Nothing is done' },
}

const ERROR_MESSAGES = {
    NO_TASK: 'There is no such task in the list.',
    NO_CHANGE: 'Nothing to change.',
    NO_DELETE: 'Nothing to delete.',
    TASK_EXISTS: 'Task is already in the list. Nothing to add.'
}

const PRIORITY = {
    HIGH: 'High',
    LOW: 'Low',
}

const TO_DO = [
    { name: 'make a tea', status: STATUSES.TO_DO.name, priority: PRIORITY.HIGH },
    { name: 'write a program', status: STATUSES.IN_PROGRESS.name, priority: PRIORITY.HIGH },
    { name: 'learn new words', status: STATUSES.TO_DO.name, priority: PRIORITY.LOW }
];

function findTaskIndex (task, toDo) {
    return toDo.findIndex(tasksList => tasksList.name === task);
}

function checkTaskExist (task, toDo) {
    if  (findTaskIndex(task, toDo) === -1) {
        return false;
    } else {
        return true;
    }
}

function addTask(task, toDo, status = STATUSES.TO_DO.name, priority = PRIORITY.LOW) {
    if (checkTaskExist(task, toDo)) {
        console.log(ERROR_MESSAGES.TASK_EXISTS);
    }
    else {
        toDo.push({name: task, status: status, priority: priority});
    }
}
addTask('drink a tea', TO_DO);
addTask('drink a tea', TO_DO);
console.log(TO_DO);

function changeTask (task, toDo, status, priority) { 
    if (checkTaskExist(task, toDo)) {
        let taskIndex = findTaskIndex(task, toDo);
        toDo[taskIndex].status = status;
        toDo[taskIndex].priority = priority;
    }
    else {
        console.log(`${ERROR_MESSAGES.NO_TASK} ${ERROR_MESSAGES.NO_CHANGE}`);
    }
}
changeTask('learn new words', TO_DO, STATUSES.IN_PROGRESS.name, PRIORITY.HIGH);
changeTask('make a snowman', TO_DO);
console.log(TO_DO);

function deleteTask (task, toDo) {
    if (checkTaskExist(task, toDo)) {
        let taskIndex = findTaskIndex (task, toDo);
        toDo.splice(taskIndex, 1);
    }
    else console.log(`${ERROR_MESSAGES.NO_TASK} ${ERROR_MESSAGES.NO_DELETE}`);
}
deleteTask('learn new words', TO_DO);
deleteTask('make a snowman', TO_DO);
console.log(TO_DO);

function showTask (toDo) {
    for (let status in STATUSES) {
        console.log(`${STATUSES[status].name}:`);

        let filteredTasks = toDo.filter(obj => (obj.status === STATUSES[status].name));

        if (filteredTasks.length === 0) {
            console.log(`\t${STATUSES[status].no_tasks_error}`);
        } else { 
            for (let task of filteredTasks) {
                console.log(`\t${task.name}`);
            }
        }
    }        
}
showTask(TO_DO);