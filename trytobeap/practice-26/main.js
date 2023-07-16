const TODO_LIST = [
    {name: 'strada', status: 'in progress', priority: 'high'},
	{name: 'собрать вещи', status: 'to do', priority: 'high'},
    {name: 'дописать TODO на массивах', status: 'in progress', priority: 'high'},
	{name: 'почистить зубы', status: 'to do', priority: 'middle'},
	{name: 'выкинуть мусор', status: 'to do', priority: 'middle'},
	{name: 'погладить кота', status: 'done', priority: 'low'},
    {name: 'погладить одежду', status: 'done', priority: 'low'}
];

const STATUSES = {
    TODO: "to do",
    INPROGRESS: "in progress",
    DONE: "done"
};

const PRIORITY = {
    LOW: 'low',
    MIDDLE: 'middle',
    HIGH: 'high'
};

function taskSearchIndex(taskName) {
    let indexOfTask;
    TODO_LIST.forEach((taskObj) => {
        indexOfTask = TODO_LIST.findIndex(taskObj => taskObj.name == taskName);
    });
    return indexOfTask;
}

function addTask(name, status = STATUSES.TODO, priority = PRIORITY.LOW) {
    if (taskSearchIndex(name) === -1) {
        newTask = {};
        newTask.name = name;
        newTask.status = status;
        newTask.priority = priority;
        TODO_LIST.push(newTask);
    } else {
        console.log('такая задача уже есть!');
    }
}

function deleteTask(taskToDel) {
    indexToDel = taskSearchIndex(taskToDel)
    if (indexToDel !== -1) {
        let taskToDel = TODO_LIST.splice(indexToDel, 1);
    } else {
        console.log('такой задачи нет!');
    }
}

function findSTATUS(statusName) {
    for (let key in STATUSES) {
        if (STATUSES[key] === statusName) {
            return key;
        }
    }
}

function changeStatus(taskToChange, statusToChange) {
    indexToChange = taskSearchIndex(taskToChange);
    // let oldStatus = STATUSES.TODO_LIST[indexToChange].status;//find status
    if (indexToChange !== -1) {
        TODO_LIST[indexToChange].status = statusToChange;
    } else if (indexToChange !== -1) {
        console.log('такой задачи нет!');
    } else if (!(statusToChange in STATUSES)) {
        console.log('такого статуса нет!');
        // TODO_LIST[indexToChange].status = oldStatus;
    }
}

function changePriority(taskToChange, priorityToChange) {
    indexToChange = taskSearchIndex(taskToChange);
    if (indexToChange !== -1) {
        TODO_LIST[indexToChange].priority = priorityToChange;
    } else if (indexToChange !== -1) {
        console.log('такой задачи нет!');
    } else if (!(priorityToChange in PRIORITY)) {
        console.log('такого приоритета нет!');
    }
}

function showList() {
    if (TODO_LIST.length === 0) {
        console.log('there is nothing in TODO list');
    }

    for (let statusIter in STATUSES) {
        console.log(`${STATUSES[statusIter].toUpperCase()}:`);
        TODO_LIST.forEach((taskObj) => {
            for (let priorityIter in PRIORITY) {
                if (taskObj.status === STATUSES[statusIter]) {
                    if (taskObj.priority === PRIORITY[priorityIter]) {
                        console.log(`\t'${taskObj.name}', '${taskObj.priority}'`);
                    }
                }
            }
        });
    }

}

addTask('приехать в Вологду', STATUSES.TODO, PRIORITY.HIGH);
// changeStatus('приехать в Вологду', STATUSES.DONE);
// changePriority('приехать в Вологду', PRIORITY.LOW);
// addTask('aboba');
// deleteTask('погладить одежду');

// changeStatus('приехать в Вологду', 'nu net');

showList();