const todoList = {
    list: {
        "Заправить кровать": 'In Progress',
        "Умыться": 'Done',
        "Позавтракать": 'In Progress',
    },
    addTask(name, status) {
        this.list[name] = status;
    },
    deleteTask(name) {
        delete this.list[name];
    },
    changeStatus(name, status) {
        this.list[name] = status;
    },
    log(name, status) {
        console.log('To Do: ');
        for (name in this.list) {
            if (this.list[name] === 'To Do') {
                console.log(`"${name}": ${this.list[name]}`);
            }
        };
        console.log(`\t `);
        console.log('In progress: ');
        for (name in this.list) {
            if (this.list[name] === 'In Progress') {
                console.log(`"${name}": ${this.list[name]}`);
            }
        };
        console.log(`\t `);
        //проверка на начилие выполненых задач
        const done = 'Done';
        let valueFoundDone = false;
        console.log('Done: ');
        for (let key in this.list) {
            if (this.list[key] === done) {
                valueFoundDone = true;
                break;
            }
        };
        if (valueFoundDone) {
            for (name in this.list) {
                    if (this.list[name] === 'Done') {
                        console.log(`"${name}": ${this.list[name]}`);
                    } 
                };
        } else {
            return console.log('Ничего не выполнено');
        };
        console.log(`\n`);
    }
};
todoList.changeStatus('Заправить кровать', 'Done');
todoList.addTask('Прочесть статью об объектах', 'To Do');
todoList.addTask('Посмотреть подскаст', 'Done');
todoList.log();
todoList.deleteTask('Заправить кровать');
todoList.deleteTask('Умыться');
todoList.log();