const STATUS = {
    TODO: 'To do',
    PROGRESS: 'In Progress',
    DONE: 'Done',
};

const PRIORITY = {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
};

const MESSAGE = {
    NOTFINDSP: 'Не найден статус и/или приоритет.',
    NOTFINDS: 'Не найден статус.',
    NOTFINDP: 'Не найден приоритет.',
    TASKEXIST: 'Такая задача уже существует.',
    TASKNOTEXIST: 'Такой задачи не существует.'
}

const list = [ 
	{name: 'create a post', status: STATUS.PROGRESS, priority: PRIORITY.LOW},  
    {name: 'test', status: STATUS.DONE, priority: PRIORITY.HIGH},
    {name: 'watch lesson', status: STATUS.TODO, priority: PRIORITY.HIGH}
];

const checkExistTask = (name, arr = list) =>  !!arr.find(task => task.name === name);
const checkExist = (value, obj) =>  !!Object.values(obj).find(info => info === value);
const checkExistSP = (status, priority) => checkExist(status, STATUS) && checkExist(priority, PRIORITY);

const addTask = (name, status = STATUS.TODO, priority = PRIORITY.LOW, arr = list) => {
    if (!checkExistTask(name)){
        if(checkExistSP(status, priority)){
           arr.push({
               name, status, priority
           }); 
        } else {
            console.log(MESSAGE.NOTFINDSP);
        }
    } else {
        console.log(MESSAGE.TASKEXIST);
    }
}

const changeTaskStatus = (name, status, arr = list) => {
    if (checkExistTask(name)){
        if(checkExist(status, STATUS)){
            index = arr.findIndex(task => task.name === name);
            arr[index].status = status; 
        } else {
            console.log(MESSAGE.NOTFINDS);
        }
    } else {
        console.log(MESSAGE.TASKNOTEXIST);
    }
}

const changeTaskPriority = (name, priority, arr = list) => {
    if (checkExistTask(name)){
        if(checkExist(priority, PRIORITY)){
            index = arr.findIndex(task => task.name === name);
            arr[index].priority = priority; 
        } else {
            console.log(MESSAGE.NOTFINDP);
        }
    } else {
        console.log(MESSAGE.TASKNOTEXIST);
    }
}

const changeTaskSP = (name, status, priority, arr = list) => {
    if (checkExistTask(name)){
        if(checkExistSP(status, priority)){
            index = arr.findIndex(task => task.name === name);
            arr[index].priority = priority; 
            arr[index].status = status;
        } else {
            console.log(MESSAGE.NOTFINDP);
        }
    } else {
        console.log(MESSAGE.TASKNOTEXIST);
    }
}

const deleteTask = (name, arr = list) => {
    if (checkExistTask(name)){
        index = arr.findIndex(task => task.name === name);
        arr.splice(index, 1);
    } else {
        console.log(MESSAGE.TASKNOTEXIST);
    }
}


addTask('create a task');

changeTaskPriority('create a task', PRIORITY.MEDIUM);
changeTaskStatus('create a task', STATUS.PROGRESS);
changeTaskSP('test', STATUS.PROGRESS, PRIORITY.LOW);

deleteTask('create a post');

console.log(list)