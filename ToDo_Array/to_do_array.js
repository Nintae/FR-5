// Status To Do
const STATUS = {
    DONE : 'Done',
    TO_DO : 'To do',
    IN_PROGRESS : 'In progress'
};

// ProritY To DO
const PRIORITY = {
    LOW : 'Low',
    HIGH : 'High'
};

// TO DO LIST
const TODO_LIST = [
    {name: 'Wash up',        status: STATUS.DONE,        priority: PRIORITY.HIGH},
    {name: 'have breakfast', status: STATUS.DONE,        priority: PRIORITY.HIGH},
    {name: 'Go to work',     status: STATUS.DONE,        priority: PRIORITY.HIGH},
    {name: 'Drink tea',      status: STATUS.DONE,        priority: PRIORITY.LOW},
    {name: 'Buy Chocolate',  status: STATUS.TO_DO,       priority: PRIORITY.LOW},
    {name: 'Perform a task', status: STATUS.IN_PROGRESS, priority: PRIORITY.HIGH}
];


function addTask (task,priority ) {
    TODO_LIST.push({
        name : task,
        status : STATUS.TO_DO,
        priority : priority
    })
}

function deleteTask (task) {
    elementTask = TODO_LIST.findIndex(element => element.name === task);
    TODO_LIST.splice(elementTask, 1)
}

function changeStatus (task,status) {
        selectionTask = TODO_LIST.find(element => element.name === task);
        selectionTask.status = status
}

function changePriority (task, priority) {
    selectionTask = TODO_LIST.find(element => element.name === task);
    selectionTask.priority = priority;
}

function showList () {
    let searcToDo = TODO_LIST.filter(element => element.status === STATUS.TO_DO)
    console.log(STATUS.TO_DO,':');
    console.log(searcToDo);

    let searcDone = TODO_LIST.filter(element => element.status === STATUS.DONE)
    console.log(STATUS.DONE, ':');
    console.log(searcDone);

    let searcInProgress = TODO_LIST.filter(element => element.status === STATUS.IN_PROGRESS)
    console.log(STATUS.IN_PROGRESS, ':')
    console.log(searcInProgress)
}

addTask('sadasda', PRIORITY.LOW)
deleteTask('Drink tea')
changeStatus('Go to work', STATUS.IN_PROGRESS)
changePriority('Wash up', PRIORITY.LOW)
showList()
