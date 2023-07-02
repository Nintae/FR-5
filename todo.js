const todo = {
    list: {
	"create a new practice task": "In Progress", 
	// "make a bed": "Done",
    "bake a pie": "In Progress", 
	// "write a post": "Done",
    "сходить в качалку": "To Do",
    },
    changeStatus(task, status) {
        if (!task || !status) {
            console.log("Введите корректное значение")
        } else {
            this.list[task] = status;
        }
    },
    addTask(task, status) {
        if (!task || !status) {
            console.log("Введите корректное значение")
        } else {
            this.list[task] = status;
        }
    },
    deleteTask(task) {
        if (!task) {
            console.log("Введите корректное значение")
        } else {
            delete this.list[task] ;
        }
    },
    deleteFull() {
        this.list = {}
    }
};
const statuses = {
    "To Do": "",
    "In Progress": "",
    "Done": ""
}

function showList() {
    for (const task in statuses) {
        let isTask = false;
        console.log(task + ":" )
        for (const key in todo.list) {
            if (todo.list[key] === task){
                console.log(`\t ${key}`)
                isTask = true
            }
        }
        if (isTask === false) {
                console.log("\t -")
            }
    }
}


// todo.changeStatus("кодинг", "Done") // меняет статус задачи
// todo.changeStatus("", "Done") // меняет статус задачи
todo.addTask("have a walk", "To Do"); // добавляет новую задачу
// todo.deleteTask('write a post'); // удаляет задачу
// todo.deleteFull()
showList();



