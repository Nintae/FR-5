let toDoList = ['почитать', 'помыть посуду', 'помыть машину', 'посадить цветы'];

const addTask = (task, list = toDoList) => {
    if (!existTask(task, list)) {
        list.push(task);
    }
}

const changeTask = (task, newTask, list = toDoList) => {
    if (existTask(task, list)) {
        list[list.indexOf(task)] = newTask;
    }
}

const deleteTask = (task, list = toDoList) => {
    if (existTask(task, list)) {
        list.splice(list.indexOf(task), 1);
    }
}

const showTask = (list = toDoList) => {
    console.log('Список задач:');
    for (const task of list) {
        console.log('\t' + task);
    }
}

const showTaskTwo = (list = toDoList) => {
    console.log('Список задач:');
    list.forEach((task, index) => {
        console.log(`\t${index + 1}. ${task}`);
    });
}

const existTask = (elem, list) => {
    return (list.indexOf(elem) > -1);
}

addTask('работать');
changeTask('работать', 'отдыхать');
deleteTask('отдыхать');
showTask();
showTaskTwo();

