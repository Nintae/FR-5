// @arttail/object_todo_console_app
const INFO_PREFIX = '#';
const INDENT = '    ';

const STATUSES = {
    TODO: 'To Do',
    IN_PROGRESS: 'In Progress',
    DONE: 'Done',
}
const WARNINGS = {
    NOTHING_TO_DELETE: `${INFO_PREFIX}No task to delete`,
    NOTHING_TO_CHANGE: `${INFO_PREFIX}No task to change status`,
    TASK_EXIST: `${INFO_PREFIX}Such a task exist, so its status has been updated`,
    INCORRECT_STATUS: `${INFO_PREFIX}Please enter correct status: "${STATUSES.TODO}", "${STATUSES.IN_PROGRESS}" or "${STATUSES.DONE}"`
}

const NOTIFICATIONS = {
    ADD: `${INFO_PREFIX}You have added a new task`,
    DELETE: `${INFO_PREFIX}You delete task`,
    CHANGE: `${INFO_PREFIX}You have changed the task`,
}

const OUTPUT_ORDER = {
    1: STATUSES.TODO,
    2: STATUSES.IN_PROGRESS,
    3: STATUSES.DONE,
}

const todoList = {
    "create a new practice task": STATUSES.IN_PROGRESS,
    "make a bed": STATUSES.DONE,
    "write a post": STATUSES.DONE,
}

function addTask(task, status = STATUSES.TODO) {
    if (isStatusNameCorrect(status)) {
        if (task in todoList) {
            console.log(WARNINGS.TASK_EXIST);
            changeStatus(task, status);
        } else {
            todoList[task] = status;
            console.log(`${NOTIFICATIONS.ADD}: "${task}" with the status: "${status}"`);
        }
    } else console.log(WARNINGS.INCORRECT_STATUS);
}

function removeTask(task) {
    if (task in todoList) {
        delete todoList[task];
        console.log(`${NOTIFICATIONS.DELETE}: "${task}"`);
    } else {
        console.log(WARNINGS.NOTHING_TO_DELETE);
    }
}

function changeStatus(task, newStatus) {
    if (isStatusNameCorrect(newStatus)) {
        if (task in todoList) {
            todoList[task] = newStatus;
            console.log(`${NOTIFICATIONS.CHANGE}: "${task}" status to: "${newStatus}"`);
        } else {
            console.log(WARNINGS.NOTHING_TO_CHANGE);
        }
    } else {
        console.log(WARNINGS.INCORRECT_STATUS);
    }
}

function isStatusNameCorrect(status, checklist = STATUSES) {
    for (const name in checklist) {
        if (checklist[name] === status) return true;
    }
}

function getFilteredList(status, list = todoList) {
    const currentList = {};

    for (let task in list) {
        if (list[task] === status) {
            currentList[task] = list[task];
        }
    }
    return currentList;
}

function printFilteredList(list, status) {
    let isEmpty = true;
    console.log(`${status}:`)
    for (const task in list) {
        console.log(`${INDENT}"${task}"`);
        isEmpty = false;
    }
    if(isEmpty) console.log(`${INDENT}-`);
}

function showList() {
    for (const status in OUTPUT_ORDER) {
        const currentListByStatus = getFilteredList(OUTPUT_ORDER[status]);
        printFilteredList(currentListByStatus,  OUTPUT_ORDER[status]);
    }
}
