const STATUSES = {
      toDo: "to do",
      inProgress: "in progress",
      done: "done",
};

const toDoList = [
    {name: "сходить на тренировку", status: STATUSES.toDo},
    {name: "закончить работу", status: STATUSES.inProgress},
    {name: "прочитать урок 18", status: STATUSES.inProgress},
    {name: "сделать ген уборку", status: STATUSES.toDo},
];

function findTaskIndex(task) {
    let index = toDoList.findIndex(indexOfTask => indexOfTask.name === task)
    return index;
};

function doesTaskExist(task) {
    if (findTaskIndex(task) != -1) return true;
    else return false;
};

function addTask(name, status) {
    if (!doesTaskExist(name)) {
        toDoList.push({
            name: name, 
            status: status,
        });
    } else console.log(`${name} ${status} - такая задача уже есть`);
};

function deleteTask(name) {
    if (doesTaskExist(name)) {
        toDoList.splice(findTaskIndex(name), 1);
    } else console.log(`${name} - такой задачи не существует`);
};

function changeTask(name, status) {
    if (doesTaskExist(name)) {
        toDoList.splice(findTaskIndex(name), 1);
        addTask(name, status);
    } else console.log(`${name} - такой задачи не существует`);
};

function showList() {

    console.log("to do:");
    const toDoFilter = toDoList.filter(toDoList => toDoList.status === STATUSES.toDo);
    toDoFilter.forEach(item => {
        console.log(`\t${item.name}`);
    });

    console.log("in progress:");
    const inProgressFilter = toDoList.filter(toDoList => toDoList.status === STATUSES.inProgress);
    inProgressFilter.forEach(item => {
        console.log(`\t${item.name}`);
    });

    console.log("done:");
    const doneFilter = toDoList.filter(toDoList => toDoList.status === STATUSES.done);
    if (doneFilter.includes(doneFilter.name) === 1) {
        doneFilter.forEach(item => {
            console.log(`\t${item.name}`);
        });
    } else console.log("\t" + "Ничего не сделано");
}


addTask("посмотреть ревью", STATUSES.toDo);
deleteTask("закончить работу");
changeTask("прочитать урок 18", STATUSES.done);
showList();