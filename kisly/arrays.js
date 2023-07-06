let toDoList = new Array();

function addTask(task) {
    toDoList.push(task);
}

function deleteTask(task) {
    for (const zadacha of toDoList) {
        if (zadacha == task) {
            toDoList.splice(toDoList.indexOf(zadacha), 1);
        }
    }
}

function showTasks() {
    for (const task of toDoList) {
        console.log(task);
    }
}

addTask("погулять");
addTask("почитать");
deleteTask("погулять");
showTasks();