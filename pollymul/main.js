const STATUS = {
    TODO: "To Do",
    INPROGRESS: "In Progress",
    DONE: "Done"
};

const ToDoList = {
    tasks: {
        "comb out the dog": STATUS.TODO,
        "complete a task on strada": STATUS.INPROGRESS,
        "walk the dog": STATUS.DONE,
        "submit a task for review": STATUS.TODO,
        "fill out the documents": STATUS.INPROGRESS,
    },

    checkTask(task){
        return task in this.tasks;
    },

    addTask(task){
        if (this.checkTask(task)) {
            console.log("this task is already there");
        } else {
            this.tasks[task] = STATUS.TODO;
        };
    },

    changeStatus(task, status) {
        if (this.checkTask(task) && status != undefined){
            this.tasks[task] = status;
        } else {
            console.log("Error. Check the task or status entry");
        };
    },

    deleteTask(task){
        if (this.checkTask(task)){
            delete this.tasks[task];
        } else {
            console.log("there is no such task");
        };
    },

    showList(){
        let stat = "To Do";
        this.TaskByStatus(stat);

        stat = "In Progress";
        this.TaskByStatus(stat);

        stat = "Done";
        this.TaskByStatus(stat);
    },
    TaskByStatus(status) {
        let i = 0;
        for (let key in this.tasks) {
            if (this.tasks[key] === status) {
                i++;
                console.log(key + ": " + this.tasks[key]);
            };
        };
        if (i === 0) console.log(`Nothing is ${status}`);
        console.log("\n");
    },
};

ToDoList.addTask("watch the live broadcast");
ToDoList.changeStatus("complete a task on strada", STATUS.DONE);
ToDoList.deleteTask("fill out the documents");

ToDoList.showList();

