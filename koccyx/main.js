const STATUS = {
    TO_DO : 'To do',
    DONE : 'Done',
    IN_PROGRESS : 'In progress',
};

const MESSAGES = {
    TASK_EMPTY : 'There is no such a task...',
    TASK_ADDED : 'Task was added',
    TASK_EXIST : 'This task is already exist...',
    TASK_CHANGED : 'Task status changed',
    TASK_DELETED : 'Task was deleted',
    TASK_WRONG_STATUS : 'Wrong status',
};

const todoApp = {
    list : {
        'cook some food' : STATUS.TO_DO,
        'feed a cat' : STATUS.DONE,
        'create a todo app' : STATUS.IN_PROGRESS,
    },

    isTask(task){
        return this.list[task];
    },

    checkStatus(status) {
        return Object.values(STATUS).includes(status);
    },

    changeStatus(task, status) {
        if (!this.isTask(task)) {
            console.log(MESSAGES.TASK_EMPTY); 
            return;
        }
        if (!this.checkStatus(status)) {
            console.log(MESSAGES.TASK_WRONG_STATUS);
            return;
        }
        console.log(this.checkStatus(status));
        this.list[task] = status;
        console.log(MESSAGES.TASK_CHANGED);
    },

    addTask(task) {
        if(this.isTask(task)) {
            console.log(MESSAGES.TASK_EXIST); 
            return;
        }
        this.list[task] = 'To do';
        console.log(MESSAGES.TASK_ADDED)
    },

    deleteTask(task) {
        if(!this.isTask(task)) {
            console.log(MESSAGES.TASK_EMPTY);
            return;
        }
        delete this.list[task];
        console.log(MESSAGES.TASK_DELETED);
    },

    showList() {
        let todoResult = '', doneResult = '', inProgressResult = '';
        
        for (let task in this.list) {
            if(this.list[task] === STATUS.TO_DO) {
                todoResult += `${task}\n`;
            }
            if(this.list[task] === STATUS.IN_PROGRESS) {
                inProgressResult += `${task}\n`;
            }
            if(this.list[task] === STATUS.DONE) {
                doneResult += `${task}\n`;
            }
        }

        if(!todoResult) {
            todoResult = '-\n';
        }
        if(!doneResult) {
            doneResult = '-\n';
        }
        if(!inProgressResult) {
            inProgressResult = '-\n';
        }

        console.log(`
To do:
${todoResult}
In progress:
${inProgressResult}
Done:
${doneResult}
        `);        
    }
}


todoApp.changeStatus('cook some food', 'Done');
todoApp.addTask('go for a walk');
todoApp.addTask('go for a walk');
todoApp.deleteTask('feed a cat');
todoApp.deleteTask('pay for rent');
todoApp.addTask('relax and have fun))');
todoApp.showList();



