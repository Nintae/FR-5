const STATUS = {
    TO_DO: "To Do",
    IN_PROGRESS: "In Progress",
    DONE: "Done",
};

const WARNINGS = {
    TASK_EXIST: `Such a task exists.`,
    INCORRECT_TASK: `The task was entered incorrectly.`,
    STATUS_NO_EXIST: `There is no such status. Check the spelling.`,
    PRIORITY_NO_EXIST: `There is no such priority. Check the spelling.`,
    TASK_NOT_EXIST: `There is no such task.`,
};

const PRIORITY = {
    LOW: "low",
    HIGH: "high",
};

const TO_DO_LIST = Array.of(
    {name: 'create a post', status: STATUS.IN_PROGRESS, priority: PRIORITY.LOW},
    {name: 'test', status: STATUS.DONE, priority: PRIORITY.HIGH},
    {name: 'check task', status: STATUS.TO_DO, priority: PRIORITY.HIGH},
    {name: 'to do task', status: STATUS.IN_PROGRESS, priority: PRIORITY.LOW},
);
 
function TaskIsString(task) {
    if (typeof task === 'string') return true;
    else return false;
}

function indexTask(task) {
    let index = TO_DO_LIST.findIndex(property => property.name === task);
    return index;
}

function TaskInList(task) {
    if (indexTask(task) != -1) return true;
    else return false;
}

function checkStatus(status) {
    for (let key in STATUS) {
        if (STATUS[key] === status) return true;
    }
    return false;
}

function checkPriority(priority) {
    for (let key in PRIORITY) {
        if (PRIORITY[key] === priority) return true;
    }
    return false;
}

function createNewTask(task, status = STATUS.TO_DO, priority = PRIORITY.LOW) {
    let newTask = {
        name: task,
        status: status,
        priority: priority,
    };
    return newTask;
}

function addTask(task, priority = PRIORITY.LOW) {
    if (TaskIsString(task)){
        if(!TaskInList(task)) {
            if(checkPriority(priority)) {
                TO_DO_LIST.push(createNewTask(task, STATUS.TO_DO, priority));
            } else console.log(`${task} ${priority} - ${WARNINGS.PRIORITY_NO_EXIST}`);
        } else console.log(`${task} ${priority} - ${WARNINGS.TASK_EXIST}`);
    } else console.log(`${task} ${priority} - ${WARNINGS.INCORRECT_TASK}`);
}

function changeStatus(task, status) {
    if (TaskIsString(task)) {
        if (TaskInList(task)) {
            if (checkStatus(status)) {
                TO_DO_LIST.splice(indexTask(task), 1, createNewTask(task, status));
            } else console.log(`${task} ${status} - ${WARNINGS.STATUS_NO_EXIST}`);
        } else console.log(`${task} ${status} - ${WARNINGS.TASK_NOT_EXIST}`); 
    } else console.log(`${task} ${status} - ${WARNINGS.INCORRECT_TASK}`);
}

function deleteTask(task) {
    if (TaskIsString(task) && TaskInList(task)) {
        TO_DO_LIST.splice(indexTask(task), 1);
    } else {
        console.log(`${task} - ${WARNINGS.TASK_NOT_EXIST} or ${WARNINGS.INCORRECT_TASK}`);
    }
}
                          
function showList() {
    console.log('\n');
    for (let key in STATUS) {
        console.log(STATUS[key]);
        sortByStatus(STATUS[key]);
    }
}

function sortByStatus(status) {
    let sortArray = TO_DO_LIST.filter(task => task.status === status);
    if (sortArray.length === 0) console.log(`Nothing is ${status}`);
    else {
        sortByPriority(sortArray);
        printMassiv(sortArray);
    }
}

function sortByPriority(array) {
    array.sort((prior1, prior2) => {
        if (prior1.priority < prior2.priority) return 1;
        if (prior1.priority > prior2.priority) return -1;
    });
    return array;
}

function printMassiv(array) {
    for (const property of array) {
        console.log('\t' + property.name + '. Priority: ' + property.priority);
    }
}


addTask('create a new project', 'high');
addTask('test', 'high');          // есть задача
addTask('watch the live stream'); // пустой приоритет
addTask(15, 'bir');               // некорректные приоритет и задача

changeStatus('to do task', 'Done');
changeStatus('test', 'low');      // некорректный статус
changeStatus('fill out the docs', 'Done'); // нет задачи
changeStatus(14, 'Done');         // некорректная задача

deleteTask('check task');
deleteTask('walk the dog');       // нет задачи
deleteTask(true);                 // некорректная задача

showList();
