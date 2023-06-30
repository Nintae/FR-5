const todoApp = {
    list : {
        'cook some food' : 'To do',
        'feed a cat' : 'Done',
        'create a todo app' : 'In progress',
    },

    isTask(task){
        return this.list[task];
    },

    changeStatus(task, status) {
        if (!this.isTask(task)) {
            console.log('There is no such a task...'); 
            return;
        }
        this.list[task] = status;
        console.log(`Task "${task}" status changed`);
    },

    addTask(task) {
        if(this.isTask(task)) {
            console.log('This task is already exist...'); 
            return;
        }
        this.list[task] = 'To do';
        console.log(`Task "${task}" was added`)
    },

    deleteTask(task) {
        if(!this.isTask(task)) {
            console.log('There is no such a task...');
            return;
        }
        delete this.list[task];
        console.log(`Task "${task}" was deleted`);
    },

    print() {
        console.log(this.list);
    },

    showList() {
        let todoResult = '', doneResult = '', inProgressResult = '';
        
        for (let task in this.list) {
            if(this.list[task] === 'To do') {
                todoResult += `${task}\n`;
            }
            if(this.list[task] === 'In progress') {
                inProgressResult += `${task}\n`;
            }
            if(this.list[task] === 'Done') {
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



