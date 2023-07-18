const TODO = {
    list: {
        "create a new practice task": "In Progress", 
        "make a bed": "Done",
        "write a post": "To Do",
    },
    addTask(taskName, taskProgress) {
        this.list[taskName] = taskProgress;
    },
    changeStatus(taskName, taskProgress) {
        this.list[taskName] = taskProgress;
    },
    deleteTask(taskName) {
    delete this.list[taskName];
    },
    showList() {
        console.log(this.list);
    },
};

TODO.deleteTask("write a post")
TODO.addTask("write a book", "In Progress")
TODO.changeStatus("make a bed", "In Progress")
console.log(TODO.list);