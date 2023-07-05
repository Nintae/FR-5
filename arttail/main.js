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
    INCORRECT_TASK_CONTENT: `${INFO_PREFIX}Please enter correct task content`,
    INCORRECT_STATUS: `${INFO_PREFIX}Please enter correct status: "${STATUSES.TODO}", "${STATUSES.IN_PROGRESS}" or "${STATUSES.DONE}"`
}

const NOTIFICATIONS = {
    ADD: `${INFO_PREFIX}You have added a new task`,
    DELETE: `${INFO_PREFIX}You delete task`,
    CHANGE: `${INFO_PREFIX}You have changed the task`,
}

const todoList = {
    "create a new practice task": STATUSES.IN_PROGRESS,
    "make a bed": STATUSES.TODO,
    "write a post": STATUSES.IN_PROGRESS,
}

const isStatusNameCorrect = (status, checklist = STATUSES) => {
    for (const name in checklist) {
        if (checklist[name] === status) return true;
    }
}

const isContentIncorrect = (task) => {
    return !((typeof task === 'string' || typeof task === 'number') && String(task).length);
}

const normalizeContent = (string) => {
    return (string).toString().trim();
}

function addTask(task, status = STATUSES.TODO) {
    if (isContentIncorrect(task)) {
        console.log(WARNINGS.INCORRECT_TASK_CONTENT);
    } else if (isStatusNameCorrect(status)) {
        task = normalizeContent(task);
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

function printByStatus(status, list) {
    let isEmpty = true;

    console.log(status + ':');
    for (const task in list) {
        if (list[task] === status) {
            console.log(`${INDENT}"${task}"`);
            isEmpty = false;
        }
    }
    if (isEmpty) console.log(`${INDENT}-`);
}

const showList = () => {
    for (const statusName in STATUSES) {
        printByStatus(STATUSES[statusName], todoList);
    }
}

addTask(345, STATUSES.DONE);
addTask('Padlo', STATUSES.DONE);
addTask(undefined, STATUSES.DONE);
showList();
// console.log(isTaskContentCorrect(124));