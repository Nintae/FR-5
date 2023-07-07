// @arttail/array_todo_console_app
const todoList = [
    {
        name: 'create a post',
        status: 'To Do',
        priority: 'low',
    },
    {
        name: 'test',
        status: 'Done',
        priority: 'high'
    }
]

const SERVICE = {
    INFO_PREFIX: '#',
    INDENT: '    ',
    DEFAULT_LIST: todoList,
}

const PROPERTY_NAMES = {
    NAME: 'name',
    STATUS: 'status',
    PRIORITY: 'priority',
}

const STATUSES = {
    TODO: 'To Do',
    IN_PROGRESS: 'In Progress',
    DONE: 'Done',
}

const PRIORITIES = {
    HIGH: 'high',
    AVERAGE: 'average',
    LOW: 'low',
}

const WARNINGS = {
    NOTHING_TO_DELETE: `${SERVICE.INFO_PREFIX}No task to delete`,
    NOTHING_TO_CHANGE: `${SERVICE.INFO_PREFIX}No task to change status`,
    TASK_EXIST: `${SERVICE.INFO_PREFIX}Such a task exist`,
    INCORRECT_TASK_CONTENT: `${SERVICE.INFO_PREFIX}Please enter correct task content`,
    INCORRECT_STATUS: `${SERVICE.INFO_PREFIX}Please enter correct status: "${STATUSES.TODO}", "${STATUSES.IN_PROGRESS}" or "${STATUSES.DONE}"`
}

const NOTIFICATIONS = {
    ADD: `${SERVICE.INFO_PREFIX}You have added a new task`,
    DELETE: `${SERVICE.INFO_PREFIX}You delete task`,
    CHANGE: `${SERVICE.INFO_PREFIX}You have changed the task`,
}

const isStatusNameCorrect = (status, checklist = STATUSES) => {
    for (const name in checklist) {
        if (checklist[name] === status) return true;
    }
}

const isContentIncorrect = (task) => {
    return !((typeof task === 'string' || typeof task === 'number') && normalizeContent(task).length);
}

const normalizeContent = (string) => {
    return (string).toString().trim();
}

function getIndex(task, list = SERVICE.DEFAULT_LIST) {
    return  (list.findIndex( taskItem => {
        return taskItem[PROPERTY_NAMES.NAME] === task;
    }))
}

function isTaskExist(task, list = SERVICE.DEFAULT_LIST) {
    return  !!~(getIndex(task, list));
}

function addTask(task, status = STATUSES.TODO, priority = PRIORITIES.HIGH) {
    function getTaskObject(name = PROPERTY_NAMES.NAME, status = PROPERTY_NAMES.STATUS, priority = PROPERTY_NAMES.PRIORITY) {
        return {
            name,
            status,
            priority,
        }
    }

    if (isContentIncorrect(task)) {
        console.log(WARNINGS.INCORRECT_TASK_CONTENT);
    } else if (isStatusNameCorrect(status)) {
        task = normalizeContent(task);
        if (isTaskExist(task, SERVICE.DEFAULT_LIST)) {
            console.log(WARNINGS.TASK_EXIST);
        } else {
            SERVICE.DEFAULT_LIST.push(getTaskObject(task, status, priority));
            console.log(`${NOTIFICATIONS.ADD}: "${task}" with the status: "${status}"`);
        }
    } else console.log(WARNINGS.INCORRECT_STATUS);
}

function removeTask(task, list = SERVICE.DEFAULT_LIST) {
    if (isTaskExist(task)) {
        list.splice(getIndex(task, list), 1);
        console.log(`${NOTIFICATIONS.DELETE}: "${task}"`);
    } else {
        console.log(WARNINGS.NOTHING_TO_DELETE);
    }
}

function changeStatus(task, newStatus) {
    if (isStatusNameCorrect(newStatus)) {
        if (isTaskExist(task)) {
            SERVICE.DEFAULT_LIST[getIndex(task)][PROPERTY_NAMES.STATUS] = newStatus;
            console.log(`${NOTIFICATIONS.CHANGE}: "${task}" status to: "${newStatus}"`);
        } else {
            console.log(WARNINGS.NOTHING_TO_CHANGE);
        }
    } else {
        console.log(WARNINGS.INCORRECT_STATUS);
    }
}

function printByStatus(status, list) {
    let isEmpty = true;
    console.log(status + ':');
    list.forEach(item => {
        if (item[PROPERTY_NAMES.STATUS] === status) {
            console.log(`${SERVICE.INDENT}"${[item[PROPERTY_NAMES.NAME]]}"`);
            isEmpty = false;
        }
    })
    if (isEmpty) console.log(`${SERVICE.INDENT}-`);
}

function printByPriority(priority, list) {
    let isEmpty = true;
    console.log(priority + ':');
    list.forEach(item => {
        if (item[PROPERTY_NAMES.PRIORITY] === priority) {
            console.log(`${SERVICE.INDENT}"${[item[PROPERTY_NAMES.NAME]]}": "${[item[PROPERTY_NAMES.PRIORITY]]}"`);
            isEmpty = false;
        }
    })
    if (isEmpty) console.log(`${SERVICE.INDENT}-`);
}

const showList = () => {
    for (const statusName in STATUSES) {
        printByStatus(STATUSES[statusName], todoList);
    }
}

const showListByPriority = () => {
    for (const priority in PRIORITIES) {
        printByPriority(PRIORITIES[priority], todoList)
    }
}

addTask('new task', STATUSES.IN_PROGRESS, PRIORITIES.AVERAGE);
showListByPriority();
// todo: Добавить вывод по статусам; 78 строка, добавить дефолтное значение