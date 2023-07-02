// Статусы:
let done = 'Done';
let inProgress = 'In Progress';
let toDo = 'To Do';

const tasksList = {
    tasks: {
        "Задача 1": toDo,
        "Задача 2": inProgress,
    },
    addTask(taskName) {
        this.tasks[taskName] = toDo;
    },
    deleteTask(taskName) {
        delete this.tasks[taskName];
    },
    changeStatus(taskName) {
        if (this.tasks[taskName] === toDo) {
            this.tasks[taskName] = inProgress;
        } else {
            this.tasks[taskName] = done;
        }
    },
    showTasks() {
        console.log('%cTo Do:', 'color: red; font-size: 18px');
        for (zadachi in tasksList.tasks) {
            if (this.tasks[zadachi] === toDo) {
                console.log(`— ${zadachi}`);
            }
        }
        console.log('%cIn Progress:', 'color: blue; font-size: 18px');
        for (zadachi in tasksList.tasks) {
            if (this.tasks[zadachi] === inProgress) {
                console.log(`— ${zadachi}`);
            }
        }
        console.log('%cDone:', 'color: black; font-size: 18px');
        for (zadachi in tasksList.tasks) {
            if (this.tasks[zadachi] === done) {
                console.log(`— ${zadachi}`);
            }
        }
    }
}

console.log(tasksList.tasks);
tasksList.addTask('Задача 3');
console.log(tasksList.tasks);
tasksList.addTask('Задача 4');
console.log(tasksList.tasks);
tasksList.changeStatus('Задача 2');
console.log(tasksList.tasks);
tasksList.changeStatus('Задача 1');
console.log(tasksList.tasks);
tasksList.deleteTask('Задача 4');
console.log(tasksList.tasks);
tasksList.showTasks();