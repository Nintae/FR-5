const TASKERROR = 'Такая задача уже существует!';
const ADDINFOMESSAGE = 'Добавлена новая задача, теперь вы можете поменять ее статус';
const CHANGEINFOMESSAGE = 'Свойства объекта изменены';
const DELETEINFOMESSAGE = 'Задача успешно удалена';


const PRIORITY = {
    LOW: 'Low',
    HIGH: 'High',
};


const STATUSES = {
    TODO: 'To do',
    IN_PROGRESS: 'In Progress',
    DONE: 'Done',
};


const todo = [
    {name: 'create a post', status: STATUSES.IN_PROGRESS, priority: PRIORITY.LOW},
    {name: 'test', status: STATUSES.DONE, priority: PRIORITY.HIGH}
];


function isIncludeTask(task) {
    result = false;
    todo.forEach(item => {
        switch (item.name) {
            case task:
                result = true;
                break;
        };
    });
    return result;
};


function addTask(task, status, priority = 'low') {
    if (isIncludeTask(task)) {
        console.log(TASKERROR);
    } else {
        const newProperty = {name: task, status: status, priority: priority};
        todo.push(newProperty);
        console.log(ADDINFOMESSAGE);
    };
};


function changeStatusPriority(task, status, priority = 'low') {
    const newProperty = {name: task, status: status, priority: priority};
    if (isIncludeTask(task)) {
        const taskIndex = todo.findIndex(item => item.name === task);
        todo[taskIndex] = newProperty;
        console.log(CHANGEINFOMESSAGE);
    } else {
        todo.push(newProperty);
        console.log(ADDINFOMESSAGE);
    };
};


function deleteTask(task) {
    if (isIncludeTask(task)) {
        const taskIndex = todo.findIndex(item => item.name === task);
        let deletedTask = todo.splice(taskIndex, 1);
        console.log(DELETEINFOMESSAGE);
    } else {
        console.log(TASKERROR);
    };
};


function showTask(status) {
    let isTaskWithStatus = false;
    const todoResult = todo.filter(item => item.status === STATUSES[key]);
    todoResult.forEach(item => {
        console.log(`\t"${item.name}"`);
        isTaskWithStatus = true;
    });
    if (!isTaskWithStatus) {
        console.log(`\tNothing is "${status}"`);
    };
};


function showList() {
    for (key in STATUSES) {
        console.log(STATUSES[key] + ':');
        showTask(STATUSES[key]);
    };
};


addTask('погулять с собакой', STATUSES.TODO);
addTask('test', STATUSES.DONE, PRIORITY.HIGH);
changeStatusPriority('сделать задание todo', STATUSES.DONE, PRIORITY.HIGH);
changeStatusPriority('погулять с собакой', STATUSES.DONE);
addTask('ерунда всякая', STATUSES.IN_PROGRESS);
deleteTask('ерунда всякая');
showList();