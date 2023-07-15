const STATUS = {
    InProgress: 'In Progress',
    Done: 'Done',
    ToDo: 'To Do'
};

const toDoList = {
    list: {
        'go walk': STATUS.InProgress,
        'do homework': STATUS.ToDo,
        'sadlsadas;': STATUS.InProgress,
    },
    changeStatus(task, taskStatus) {
        this.list[task] = taskStatus;
    },
    addTask(task, taskStatus) {
        this.list[task] = taskStatus;
    },
    deleteTask(task) {
        delete this.list[task];
    },
    showList() {
        console.log("To do:\n")
        for (const task in this.list) {
            if (this.list[task] === STATUS.ToDo) {
                console.log(task);
          };
        };
        console.log("In Progress:\n")
        for (const task in this.list) {
            if (this.list[task] === STATUS.InProgress) {
                console.log(task);
          };
        };
        console.log("Done:\n")
        for (const task in this.list) {
            if (this.list[task] === STATUS.Done) {
                console.log(task);
          };
        };
    }
};
toDoList.changeStatus('go walk', STATUS.Done);

toDoList.addTask('read the book', STATUS.InProgress);

toDoList.deleteTask('do homework');

toDoList.showList();

