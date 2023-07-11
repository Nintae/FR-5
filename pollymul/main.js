const STATUS = {
    TO_DO: "To Do",
    IN_PROGRESS: "In Progress",
    DONE: "Done"
};

const ToDoList = {
    tasks: {
        "comb out the dog": STATUS.TO_DO,
        "complete a task on strada": STATUS.IN_PROGRESS,
        "walk the dog": STATUS.DONE,
        "submit a task for review": STATUS.TO_DO,
        "fill out the documents": STATUS.IN_PROGRESS,
    },

    WARNINGS: {
        TASK_EXIST: `Such a task exists.`,
        INCORRECT_TASK: `The task was entered incorrectly.`,
        STATUS_NO_EXIST: `There is no such status. Check the spelling.`,
        TASK_NOT_EXIST: `There is no such task.`,
    },

    checkStatus(status) {
        for (const key in STATUS) {
            if (STATUS[key] === status) return true;
        }
        return false;
    },

    isString(task) {
        if (typeof task === 'string') return true;
        else return false;
    },

    checkTask(task) {
        return task in this.tasks;
    },

    addTask(task) {
        if (this.isString(task)) {
            if(!this.checkTask(task)) {
                this.tasks[task] = STATUS.TO_DO;
            } else console.log(task + ': ' + this.WARNINGS.TASK_EXIST); 
        } else console.log(task + ': ' + this.WARNINGS.INCORRECT_TASK);
    },

    changeStatus(task, status) {
        if (this.isString(task)) {
            if(this.checkTask(task)) {
                if (this.checkStatus(status)){
                    this.tasks[task] = status;
                } else console.log(status + ': ' + this.WARNINGS.STATUS_NO_EXIST);
            } else console.log(task + ': ' + this.WARNINGS.TASK_NOT_EXIST); 
        } else console.log(task + ': ' + this.WARNINGS.INCORRECT_TASK);
    },

    deleteTask(task) {
        if (this.isString(task)) {
            if(this.checkTask(task)) {
                delete this.tasks[task];
            } else console.log(task + ': ' + this.WARNINGS.TASK_NOT_EXIST); 
        } else console.log(task + ': ' + this.WARNINGS.INCORRECT_TASK);
    },

    showList(){
        for (let key in STATUS) {
            let stat = STATUS[key];
            this.TaskByStatus(stat);
        }
    },

    TaskByStatus(status) {
        console.log("\n");
        let i = 0;
        for (let key in this.tasks) {
            if (this.tasks[key] === status) {
                i++;
                console.log(key + ": " + this.tasks[key]);
            }
        }
        if (i === 0) console.log(`Nothing is ${status}`);
    },
};


ToDoList.addTask("walk the dog");                            // задача существует
ToDoList.addTask("watch the live broadcast");
ToDoList.addTask(15);                                        // некорректный ввод

ToDoList.changeStatus("complete a task on strada", STATUS.DONE);
ToDoList.changeStatus("new task", STATUS.DONE);              // задача не существует
ToDoList.changeStatus("watch the live broadcast", "Done");   // другой способ ввода
ToDoList.changeStatus("watch the live broadcast", "Finish");     // статус не существует

ToDoList.deleteTask("fill out the documents");
ToDoList.deleteTask("create a new project");                          // задача не существует
ToDoList.deleteTask(true);                                    // некорректный ввод

ToDoList.showList();

