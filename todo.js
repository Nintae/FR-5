const todo = {
    list: {
	"create a new practice task": "In Progress", 
	"make a bed": "Done",
    "lol a cake": "In Progress", // задача "заправить кровать" в статусе "Готово"
	"write a post": "To Do",
    "сходить": "To Do",
    },
    changeStatus(task, status) {
        if (task === "" || status === "") {
            console.log("Введите корректное значение")
        } else {
            this.list[task] = status;
        }
    },
    addTask(task, status) {
        this.list[task] = status;
    },
    deleteTask(task) {
        delete this.list[task]
    },
};

function showList(task) {
    let counter = 0
    for (const task in todo.list) {
        if (todo.list[task] === "To Do") {
            console.log(`${task}: ${todo.list[task]}`);
            
        } else if (todo.list[task] === "In Progress"){
            console.log(`${task}: ${todo.list[task]}`)
            
        } else if (todo.list[task] === "Done"){
            console.log(`${task}: ${todo.list[task]}`)
        }
    }
    for (const task in todo.list) {
        if (todo.list[task] === "Done"){
            counter++
        }
    }
    switch(counter){
        case 0:
            console.log('Nothing is Done');
            break;
        default: 
            console.log('Вы вы уже что то выполнили')
    }
}





todo.changeStatus("", "Done") // меняет статус задачи
todo.changeStatus("write a post", "Done") // меняет статус задачи
todo.addTask("have a walk", "To Do"); // добавляет новую задачу
todo.deleteTask('write a post'); // удаляет задачу
showList();



