const todo = {
    list: {
	"create a new practice task": "In Progress", 
	"make a bed": "Done",
    "bake a pie": "In Progress", // задача "заправить кровать" в статусе "Готово"
	"write a post": "Done",
    "сходить в качалку": "To Do",
    },
    changeStatus(task, status) {
        if (task === "" || status === "") {
            console.log("Введите корректное значение")
        } else {
            this.list[task] = status;
        }
    },
    addTask(task, status) {
        if (task === "" || status === "") {
            console.log("Введите корректное значение")
        } else {
            this.list[task] = status;
        }
    },
    deleteTask(task) {
        if (task === "") {
            console.log("Введите корректное значение")
        } else {
            delete this.list[task] ;
        }
    },
};

function showList() {
    // let counter = 0
    let a = false;
    for (const task in todo.list) {
        if (todo.list[task] === "To Do") {
            console.log(`${task}: ${todo.list[task]}`);
        }
    }
    for (const task in todo.list) {
        if (todo.list[task] === "In Progress"){
            console.log(`${task}: ${todo.list[task]}`)   
        }
    }
    for (const task in todo.list) {
        if (todo.list[task] === "Done"){
            console.log(`${task}: ${todo.list[task]}`)
            a = true
        }
    }
    if (a == false) {
        console.log("Nothing is Done")
    }
}


// todo.changeStatus("кодинг", "Done") // меняет статус задачи
// todo.changeStatus("", "Done") // меняет статус задачи
// todo.addTask("have a walk", "To Do"); // добавляет новую задачу
// todo.deleteTask('write a post'); // удаляет задачу
showList();



