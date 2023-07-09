// @arttail/array_todo_console_app
const todoList = [
    {
        name: 'create a post',
        status: 'To Do',
        priority: 'Low',
    },
    {
        name: 'test',
        status: 'Done',
        priority: 'High'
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
    HIGH: 'High',
    AVERAGE: 'Average',
    LOW: 'Low',
}

const WARNINGS = {
    NOTHING_TO_DELETE: `${SERVICE.INFO_PREFIX}No task to delete`,
    NOTHING_TO_CHANGE: `${SERVICE.INFO_PREFIX}No task to change status`,
    TASK_EXIST: `${SERVICE.INFO_PREFIX}Such a task exist`,
    INCORRECT_TASK_CONTENT: `${SERVICE.INFO_PREFIX}Please enter correct task content`,
    INCORRECT_STATUS: `${SERVICE.INFO_PREFIX}Please enter correct status: "${STATUSES.TODO}", "${STATUSES.IN_PROGRESS}" or "${STATUSES.DONE}"`,
    INCORRECT_SHOW_PARAMETER: `${SERVICE.INFO_PREFIX}Please enter correct show option: "${PROPERTY_NAMES.STATUS}" or "${PROPERTY_NAMES.PRIORITY}"`,
}

const NOTIFICATIONS = {
    ADD: `${SERVICE.INFO_PREFIX}You have added a new task`,
    DELETE: `${SERVICE.INFO_PREFIX}You delete task`,
    CHANGE: `${SERVICE.INFO_PREFIX}You have changed the task`,
}

const normalizeContent = string => string.toString().trim();
const isTaskExist = (task, list = SERVICE.DEFAULT_LIST) => (getIndex(task, list) !== -1);
const isContentIncorrect = (task) => { //NaN
    const isNotStringOrNumber = typeof task !== 'string' && typeof task !== 'number'// && !isFinite(task);
    const isEmptyValue = !task;

    return isEmptyValue || isNotStringOrNumber;
}

function isStatusNameCorrect(status, checklist = STATUSES) {
    for (const name in checklist) {
        if (checklist[name] === status) return true;
    }
}

function getIndex(task, list = SERVICE.DEFAULT_LIST) {
    return  list.findIndex( taskItem => taskItem[PROPERTY_NAMES.NAME] === task);
}

function addTask(task, status = STATUSES.TODO, priority = PRIORITIES.HIGH) {
    function getTaskObject(name, status, priority) {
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

function printByParameter(showParameter, parameterName, list = todoList) {
    let isEmpty = true;

    console.log(parameterName + ':');
    list.forEach(item => {
        const isValuesMatch = item[showParameter] === parameterName;

        if (isValuesMatch) {
            const isNameStatus = showParameter === PROPERTY_NAMES.STATUS;

            const stringByStatus = `${SERVICE.INDENT}"${item[PROPERTY_NAMES.NAME]}"`;
            const stringByPriority = `${SERVICE.INDENT}"${item[PROPERTY_NAMES.NAME]}": "${item[PROPERTY_NAMES.STATUS]}"`;
            const outputString = (isNameStatus) ? stringByStatus : stringByPriority;

            console.log(outputString);
            isEmpty = false;
        }
    })
    if (isEmpty) console.log(`${SERVICE.INDENT}-`);
}

const showList = (showParameter = PROPERTY_NAMES.STATUS, ) => {
    let parameterList;

    switch (showParameter) {
        case PROPERTY_NAMES.STATUS:
            parameterList = STATUSES;
            break;
        case PROPERTY_NAMES.PRIORITY:
            parameterList = PRIORITIES;
            showParameter = PROPERTY_NAMES.PRIORITY;
            break
        default:
            console.log(WARNINGS.INCORRECT_SHOW_PARAMETER);
            break;
    }

    for (const property in parameterList) {
        printByParameter(showParameter, parameterList[property]);
    }
}
