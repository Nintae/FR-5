const STATUSES = {
    TO_DO: "To do",
    IN_PROGRESS: "In Progress",
    DONE: "Done",
};

const list = {
	"create a new practice task": STATUSES.IN_PROGRESS, 
	"make a bed": STATUSES.DONE, // задача "заправить кровать" в статусе "Готово"
	"write a post": STATUSES.TODO,
}

const die = (str) => {
    throw new Error(str || 'Script ended by death');
}

const checkExist = (key, obj = list) =>  key in obj;

const changeStatus = (key, value, obj = list) => {
    if (checkExist(key)){
        obj[key] = value; 
    }
}

const addTask = (key, value = STATUSES.TO_DO, obj = list) => {
    if (!checkExist(key)){
       obj[key] = value;  
    }
}

const deleteTask = (key, obj = list) => {
    if (checkExist(key)){
       delete obj[key];  
    }
}

const isEmptyObj = (obj) => {
    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            return false;
        }
    }
    return true;
}

const showStatus = (status, obj = list) => {
    statusInfo = '';
    for (let task in obj){
        if (obj[task] === status) {
            statusInfo += `\t ${task} \n`;
        }
    }
    if (!statusInfo){
        return `Nothing is ${status} \n`;
    } else {
        return `${status}: \n ${statusInfo}`;
    }
}

const showList = (obj = list) => {
    str = '';
    
    if (isEmptyObj(obj)){
        str = 'You have no tasks';
    } else {
        for (let status in STATUSES){
            str += `${showStatus(STATUSES[status])} \n`;
        }
    }   
    console.log(str);
}

const showStatusColor = (status, obj = list) => {
    statusInfo = '';
    for (let task in obj){
        if (obj[task] === status) {
            statusInfo += `\t ${task} \n`;
        }
    }
    if (!statusInfo){
        console.log(`Nothing is ${status} \n`);
    } else {
        if(status == STATUSES.DONE){
           console.log(`\%c${status}: \n`, 'color: yellow');    
        } else {
            console.log(`${status}: \n`);
        }
        
        console.log(`\%c${statusInfo}`, 'color: green'); 
    }
}

const showListColor = (obj = list) => {
    if (isEmptyObj(obj)){
        console.log('You have no tasks');
    } else {
        for (let status in STATUSES){
            showStatusColor(STATUSES[status]);
        }
    }
}


changeStatus('write a post', 'Done') // меняет статус задачи
addTask('have a walk'); // добавляет новую задачу
deleteTask('have a walk'); // удаляет задачу
showList(); // показывает список всех задач
showListColor();