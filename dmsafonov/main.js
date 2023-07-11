const STATUSES = {
    DONETASK: 'Выполнено',
    NEWTASK: 'Новая задача',
    INPROGRESS: 'В процессе'
};
const PRIORITY = {
    LOW: 'Это дело можно отложить',
    HIGHT: 'Не медли, срочная таска'
}
const CONFIRMATION = {
    ADDED_TASK: 'Задача добавлена',
    DELETED_TASK: 'Задача удалена',
    CHANGED_STATUS: 'Статус изменён',
    CHANGED_PRIORITY: 'Приоритет задачи изменён',
    NO_TASKS_IN_STATUS: 'Задачи в данном статусе отсутствуют'
};
const ERRORS = {
    EXIST_TASK: 'Такая задача уже существует',
    NOT_EXIST_TASK: 'Такой задачи не существует',
    EXIST_STATUS: 'Задача уже в этом статусе',
    NOT_EXIST_STATUS: 'Введён некорректный статус',
    EXIST_PRIORITY: 'Этот приоритет уже задан',
    NOT_EXIST_PRIORITY: 'Такого приоритета не существует',
    INCORRECT_DATA: 'Введены неверные данные. Введите тип string',
    INCORRECT_PRIORITY: 'Некорректный приоритет'
}
const list = [
]

function existingTask(arr, task) {
    const existingTask = arr.find(obj => obj.task === task);
    return existingTask
}
function arrPush(arr, task) {
    arr.push({
        task: task,
        status: STATUSES.NEWTASK,
        priority: PRIORITY.LOW
    })
    console.log(CONFIRMATION.ADDED_TASK)
}

function addTask(arr, task) {
    if (typeof (task) !== 'number') {
        task = task.trim();
    }
    if (arr.length === 0) {
        arrPush(arr, task)
    } else {
        existingTask(arr, task)
        const correctString = !existingTask(arr, task) && typeof (task) !== 'number' && task !== '';

        if (correctString) {
            arrPush(arr, task);
        }
        else if (typeof (existingTask(arr, task))) {
            console.log(ERRORS.EXIST_TASK);
        }
        else {
            console.log(ERRORS.INCORRECT_DATA)
        }
    }

}

function deleteTask(arr, task) {
    if (existingTask(arr, task)) {
        const delElem = arr.findIndex(elem => elem.task === task);
        arr.splice(delElem, 1);
        console.log(CONFIRMATION.DELETED_TASK)
    }
    else if (typeof (task) === 'undefined') {
        console.log(ERRORS.INCORRECT_DATA);
    }
    else {
        console.log(ERRORS.NOT_EXIST_TASK)
    }
}

function changeStatus(arr, task, status) {
    const existingStatus = arr.find(obj => obj.status === status);
    const correctStatus = (status === STATUSES.INPROGRESS || status === STATUSES.DONETASK);
    if (existingStatus && existingTask(arr, task)) {
        console.log(ERRORS.EXIST_STATUS);
    }
    else if (existingTask(arr, task) && correctStatus) {
        existingTask(arr, task).status = status;
        console.log(CONFIRMATION.CHANGED_STATUS)
    }
    else {
        console.log(ERRORS.NOT_EXIST_STATUS)
    };
}

function changePriority(arr, task, priority) {
    const existingPriority = arr.find(elem => elem.priority === priority)
    const correctPriority = (priority === PRIORITY.HIGHT || priority === PRIORITY.LOW);
    if (correctPriority && existingTask(arr, task) && !existingPriority) {
        const editPriority = arr.findIndex(elem => elem.task === task);
        arr[editPriority].priority = priority;
        console.log(CONFIRMATION.CHANGED_PRIORITY)
    }
    else if (existingPriority) {
        console.log(ERRORS.EXIST_PRIORITY);
    }
    else {
        console.log(ERRORS.NOT_EXIST_PRIORITY)
    };
}
function enumerationArr(arr) {
    for (elem of arr) {
        console.log(`\t\t\t\t\t\t${elem}`);
    }
}
function emptinessСheckArr(status, arr) {
    console.log(`${status}:`);
    if (arr.length === 0) {
        console.log(`\t\t\t\t\t\t${CONFIRMATION.NO_TASKS_IN_STATUS}`)
    } else {
        enumerationArr(arr);
    }
};
function showTask(arr) {
    const arrNewTask = [];
    const arrInProgress = [];
    const arrDoneTask = [];
    for (elem of arr) {
        if (elem.status === STATUSES.NEWTASK) {
            arrNewTask.push([`${elem.task}: ${elem.priority}`])
        }
        else if (elem.status === STATUSES.INPROGRESS) {
            arrInProgress.push([`${elem.task}: ${elem.priority}`])
        }
        else {
            arrDoneTask.push([`${elem.task}: ${elem.priority}`])
        }
    }
    console.log(arrNewTask);
    console.log(arrInProgress);
    console.log(arrDoneTask);

    emptinessСheckArr(STATUSES.NEWTASK, arrNewTask);
    emptinessСheckArr(STATUSES.INPROGRESS, arrInProgress);
    emptinessСheckArr(STATUSES.DONETASK, arrDoneTask);
}

addTask(list, 'Бегать');
addTask(list, 'Работать');
addTask(list, 'Работать');
addTask(list, 'Прыгать');
addTask(list, 'Лежать');
addTask(list, 254);
addTask(list, '');
deleteTask(list, 'Прыгать')
deleteTask(list, 'Прыгать')
changeStatus(list, 'Лежать', STATUSES.NEWTASK);
changeStatus(list, 'Лежать', STATUSES.DONETASK);
changeStatus(list, 'Лежать', STATUSES.DONETASK);
changeStatus(list, 'Лежать', STATUSES.DONETAS);
changeStatus(list, 'Лежат', STATUSES.DONETASK);
changePriority(list, 'Лежать', PRIORITY.HIGHT)
changePriority(list, 'Лежать', PRIORITY.HIGHT)
deleteTask(list, 'working');
changePriority(list, 'listing', PRIORITY.HIGHT);
changePriority(list, 'listing', PRIORITY.HIGHT);
changePriority(list, 'lcscscs', 'fvevrvr');
changePriority(list, 'lcscscs', '  ');
console.log(list)
showTask(list)
