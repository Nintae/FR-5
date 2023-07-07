const STATUS = {
    TO_DO: "To Do",
    IN_PROGRESS: "In Progress",
    DONE:"Done",
}

const PRIORITY = {
    HIGH: "high",
    LOW: "low",
}

const ERRORS = {
    EMPITY_TAKS: "пусткая строка, задача введена не корректно",
    REPEATED_TASK: "такая задача уже существует и не будет добавдена в список",
    ABSENT_TASK: "не удалось найти задачу",
}

const CONSOLE_COLORS = {
    ANSI_GREEN: "\x1b[32m",
    ANSI_YELLOW: "\x1b[33m",
    ANSI_CYAN: "\x1b[36m",
    ANSI_PURPULLE: "\x1b[35m",
    ANSI_RESET: "\x1b[0m",
    ANSI_RED: "\x1b[41m"
}

const COLOR_STATUS = {
    TO_DO_COLOR : `To ${CONSOLE_COLORS.ANSI_PURPULLE}Do${CONSOLE_COLORS.ANSI_CYAN}:${CONSOLE_COLORS.ANSI_RESET}`,
    DONE_COLOR : CONSOLE_COLORS.ANSI_YELLOW + STATUS.DONE + CONSOLE_COLORS.ANSI_CYAN + `:` + CONSOLE_COLORS.ANSI_RESET,
    IN_PROGRES_COLOR : STATUS.IN_PROGRESS + CONSOLE_COLORS.ANSI_CYAN + `:` + CONSOLE_COLORS.ANSI_RESET,
    EMPTY_LIST_COLOR : (`    ${CONSOLE_COLORS.ANSI_CYAN}-${CONSOLE_COLORS.ANSI_RESET}`),
}

const list = [ 
	{name: "create a post", status: 'In progress', priority: 'low'}, 
    {name: 'test', status: 'Done', priority: 'high'} ,
]

STATUS.TO_DO = COLOR_STATUS.TO_DO_COLOR;
STATUS.IN_PROGRESS = COLOR_STATUS.IN_PROGRES_COLOR;
STATUS.DONE = COLOR_STATUS.DONE_COLOR;

function addTask(taskName, priority = PRIORITY.HIGH){
    if (!checkTask(taskName)){
        list.push({name: taskName, status: STATUS.TO_DO, priority: priority});
    } else {
        console.log(ERRORS.REPEATED_TASK);
    }
}

function changeStatus(taskName, newStatus){
    if(checkTask(taskName)){
        let index = checkIndex(taskName);
        list[index].status = newStatus;
    } else {
        console.log(ERRORS.ABSENT_TASK);
    }
}

function deleteTask(taskName){
    if(checkTask(taskName)){
        let index = checkIndex(taskName);
        list.splice(index, 1);
    } else {
        console.log(ERRORS.ABSENT_TASK);
    }
}

function checkTask(taskName){
    if(taskName === "" || taskName === taskName.trim()){
        let checkTask = list.findIndex(task => task.name === taskName);
        if (checkTask >= 0){
            return  true;
        } else {
            return false;
        }
    } else {
        console.log(ERRORS.EMPITY_TAKS);
    }
}

function checkIndex(taskName){
    let checkTask = list.findIndex(task => task.name === taskName);
    return checkTask;
}

function showList(){
    for (let key in STATUS){
        console.log(`${STATUS[key]}`);
        printTasks(STATUS[key]);
    }
}

function printTasks(status){
    let checkStatus = false;
    for (let key of list){
        if (key.status === status){
            checkStatus = true;
            console.log(`     ${CONSOLE_COLORS.ANSI_GREEN}"${key.name}"${CONSOLE_COLORS.ANSI_RESET}`);
        }
    }

    if (!checkStatus){
        console.log(`     ${CONSOLE_COLORS.ANSI_CYAN}-${CONSOLE_COLORS.ANSI_RESET}`);
    }
}

changeStatus("test", STATUS.TO_DO);
changeStatus("create a post", STATUS.DONE);
addTask("create a post1");
addTask("create a post2");
addTask("create a post3");
addTask("create a post4");
addTask("create a post5");
addTask("create a post6");
deleteTask("create a post3");
showList();
