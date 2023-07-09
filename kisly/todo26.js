const STATUSES = {
    TO_DO: 'To do',
    IN_PROGRESS: 'In progress',
    DONE: 'Done',
}

const PRIORITIES = {
    HIGH: 'high',
    LOW: 'low',
}

const todoList = new Array();

function sortByPriority() {
    const sortedTodoList = todoList.sort((task1, task2) => {
        if(task1.prior > task2.prior) return 1;
        if(task1.prior < task2.prior) return -1;
        return 0
    })
    return sortedTodoList;
}

function showByStatus(list, stat) {
    let noTask = true;
    console.log(stat + ':');

    if(stat === 'Done') { 
        list.forEach(element => { 
            if (element.status === stat) {
                console.log('    ' + element.name)
                noTask = false;
            }
        }); 
    } else {

        list.forEach(element => { 
            if (element.status === stat) {
                console.log('    ' + element.name + ', priority - ' + element.prior); 
                noTask = false;
            }   
        });
    }
    if(noTask) {
        console.log('    -');
    }
}

function addTask(task, priority) {
    todoList.push({name: task, status: STATUSES.TO_DO, prior: priority});
}

function deleteTask(task) {
    const taskToDelete = todoList.find(zadacha => zadacha.name === task);
    todoList.splice(todoList.indexOf(taskToDelete), 1);
}

function changeStatus(task, newStatus) {
    const taskToChange = todoList.find(zadacha => zadacha.name === task);
    taskToChange.status = newStatus;
}

function changePriority(task, newPriority) {
    const taskToChange = todoList.find(zadacha => zadacha.name === task);
    taskToChange.prior = newPriority;
}

function showList() {
    const sortedTodoList = sortByPriority();
    showByStatus(sortedTodoList, STATUSES.TO_DO);
    showByStatus(sortedTodoList, STATUSES.IN_PROGRESS)
    showByStatus(sortedTodoList, STATUSES.DONE);
}

addTask('cook', PRIORITIES.HIGH);
addTask('walk', PRIORITIES.LOW);
addTask('study', PRIORITIES.HIGH);
addTask('drink', PRIORITIES.LOW);
addTask('wash', PRIORITIES.HIGH);
changeStatus('walk', STATUSES.DONE);


showList();