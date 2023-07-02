const logTask = (task) => {
    taskCounter = 0
    console.log(task, ":")
    for (i in todoList.list) {
        if(todoList.list[i] == task){
            console.log("  ", i);
            taskCounter++
        } 
    }
    if(taskCounter == 0) {
        console.log("-");
    return 0;
    }
}

const  todoList = {
    list: {},
    addTask(task, status = "To do") {
        this.list[task] = status;
    },
    deleteTask(task) {
        delete this.list[task]
    },
    changeStatus(task, status) {
        this.list[task] = status;
    },
    showList() {
        logTask("To do");
        logTask("In progress");
        logTask("Done");
    }
}

todoList.addTask("Do homework");
todoList.addTask("Listen music");
todoList.addTask("Go for a walk");
todoList.changeStatus("Listen music", "Done");
todoList.deleteTask("Go for a walk"); 
todoList.addTask("drink beer");
todoList.changeStatus("drink beer", "In progress")
todoList.showList();