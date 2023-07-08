const STATUS = {
    TO_DO : 'To do',
    DONE : 'Done',
    IN_PROGRESS : 'In progress',
};

const PRIORITY = {
    LOW : 'low',
    HIGH : 'high'
};

const MESSAGES = {
    TASK_EMPTY : 'There is no such a task...',
    TASK_ADDED : 'Task was added',
    TASK_EXIST : 'This task is already exist...',
    TASK_CHANGED : 'Task status changed',
    TASK_DELETED : 'Task was deleted',
    WRONG_STATUS : 'Wrong status',
    WRONG_PRIORITY : 'Wrong priority'
};

const todoApp = {
    list : [
        {name: 'create todo app', status: STATUS.IN_PROGRESS, priority: PRIORITY.HIGH},
        {name: 'do maths', status: STATUS.TO_DO, priority: PRIORITY.HIGH},
        {name: 'merge branches in git', status: STATUS.DONE, priority: PRIORITY.LOW},
    ],

    checkStatus(status) {
        return Object.values(STATUS).includes(status);
    },

    checkPriority(priority) {
        return Object.values(PRIORITY).includes(priority);
    },

    findTask(task) {
        return this.list.find(elem => elem.name === task);
    },

    arrayLengthCheck(arr) {
        return !!arr.length;
    },

    changeStatus(task, status) {
        let currentTask = this.findTask(task);
        if (!currentTask) {
            console.log(MESSAGES.TASK_EMPTY);
            return;
        } else if (!this.checkStatus(status)) {
            console.log(MESSAGES.WRONG_STATUS);
            return;
        }
        currentTask.status = status;
        console.log(MESSAGES.TASK_CHANGED);
    },


    addTask(task, newPriority) {
        if (this.findTask(task)) {
            console.log(MESSAGES.TASK_EXIST);
            return;
        }
        if (!this.checkPriority(newPriority)) {
            console.log(MESSAGES.WRONG_PRIORITY);
            return;
        }
        
        let currentTask = {name: task, status: STATUS.TO_DO, priority: newPriority}

        if(newPriority === PRIORITY.HIGH) {
            this.list.unshift(currentTask);
        } else {
            this.list.push(currentTask);
        }
    },

    deleteTask(task) {
        let currentTask = this.findTask(task);

        if (!currentTask) {
            console.log(MESSAGES.TASK_EMPTY);
            return;
        }

        this.list.splice(this.list.indexOf(currentTask),1);
        console.log(MESSAGES.TASK_DELETED);
    },

    showList() {
        Object.values(STATUS).forEach(status => {
            console.log(status + ':');
            let counter = 0;
            this.list.forEach((elem) => {
                if (elem.status === status) {
                    counter++;
                    console.log(`\t${elem.name}`);
                }
            })
            if(!counter) console.log(`\t-`);
        });
    },
}

todoApp.changeStatus('do maths', 'Done');
todoApp.addTask('do mathss', 'low');
todoApp.showList();
todoApp.addTask('sleep))', 'low');
todoApp.deleteTask('do mathss');
todoApp.deleteTask('do homework');
todoApp.showList();
todoApp.addTask('go for a walk', 'high');
todoApp.deleteTask('feed a cat');
todoApp.deleteTask('pay for rent');
todoApp.addTask('relax and have fun))');
todoApp.changeStatus('create todo app', STATUS.DONE)
todoApp.showList();



