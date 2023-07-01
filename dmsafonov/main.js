const DONETASK = 'Выполнено';
const NEWTASK = 'Новая задача';
const INPROGRESS = 'В процессе';
const list = {
    listTasks: {},
    addTask(task){
        if(task in this.listTasks){
            console.log(`Задача ${task} уже существует! Введите новое задание или измените название`)
        } 
        else if(task === ''){
            console.log('Введите задачу!')
        } 
        else{
            this.listTasks[task] = NEWTASK;
            console.log(`Задача ${task} добавлена!`);
        }
    },
    deleteTask(task){
        if(task in this.listTasks){
            delete this.listTasks[task];
            console.log(`Задача ${task} удалена!`);
        } else{
            console.log(`Задача ${task} не существует`);
        }
    },
    changeStatus(task, status){
        if(task in this.listTasks){
            if(this.listTasks[task] !== status && (
                status===DONETASK || 
                status===INPROGRESS || 
                status === NEWTASK)){
                this.listTasks[task] = status;
                console.log(`Статус задачи ${task} изменён на ${status}`);
                }
            else if(this.listTasks[task] === status){
                console.log(`Задача ${task} уже в статусе ${status}`)
            } 
            else{
                console.log('Введите корректный статус')
            }
        } else{
            console.log(`Задача ${task} не найдена! Добавьте её!`)
        }
    },
    showList(){
        let doneOrder = 0;
        console.log(`Новые задачи:`);
        for(key in this.listTasks){
            if(this.listTasks[key] === NEWTASK){
                console.log(`\t\t\t${key}`)
            }
        }
        console.log(`В процессе:`);
        for(key in this.listTasks){
            if(this.listTasks[key] === INPROGRESS){
                console.log(`\t\t\t${key}`)
            }
        }
        console.log(`Выполнено:`);
        for(key in this.listTasks){
            if(this.listTasks[key] === DONETASK){
                doneOrder++;
                console.log(`\t\t\t${key}`)
            }
        }
        switch(doneOrder){
            case 0: console.log('Ни одна задача не выполнена');
            break;
            case 1: console.log('Выполнена 1 задача');
            break;
            case 2 || 3 || 4: console.log(`Выполнено ${doneOrder} задачи`);
            break;
            default: console.log(`Выполнено ${doneOrder} задачи`);
        }
    }
    
};
list.addTask('Спать');
list.addTask('Сидеть');
list.addTask('Бежать');
list.addTask('');
list.deleteTask('Спать');
list.changeStatus('Сидеть', INPROGRESS);
list.changeStatus('Сидеть', INPROGRESS);
list.changeStatus('Сидеть', 'ffsfaf');
list.changeStatus('Летать', INPROGRESS);
list.changeStatus('Бежать', DONETASK);
list.addTask('Смотреть');
list.addTask('Летать');
list.addTask('Говорить');
list.changeStatus('Летать', DONETASK);
list.showList();
list.showList();