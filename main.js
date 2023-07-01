const DONE = 'done';
const PROGRESS = 'in progress';
const TODO = 'to do';

const list = {
	'create a new practice task': 'in progress', 
	'make a bed': 'done', // задача 'заправить кровать' в статусе 'Готово'
	'write a post': 'to do'
};

const addTask = (task, status) => {
    if (!task) {
        console.log('Укажите название задачи');
        return;
    }
    if (!status) {
        console.log(task + ' - укажите статус');
        return;
    }
        list[task] = status;
}


const deleteTask = (task) => {
    if (task in list) {
        delete list[task];
    } else console.log(task + ' - Такой задачи нет в списке, проверьте имя')
};

const changeTask = (task, status) => {
    if (task in list) {
        list[task] = status;
    } else console.log(task + ' - Такой задачи нет в списке, проверьте имя');
}

const showList = () => {
    let doneEmpty = false;
    console.log( '\n' + TODO + ':')

    for(let key in list) {
        if (list[key] == TODO) {
            console.log('    "'+ key + '"')  
        }
    } 
    console.log('\n' + PROGRESS + ':')
    for(let key in list) {
        if (list[key] == PROGRESS) {
            console.log('    "'+ key + '"')  
        }
    }
    console.log('\n' + DONE + ':')
    for(let key in list) {
        if (list[key] == DONE) {
            console.log('    "'+ key + '"')
            doneEmpty = true; 
        } 
    }
    if (!doneEmpty) {
        console.log('\n Ничего не сделано');
    } 
}
    

addTask('to wash', PROGRESS);
addTask('to run');
addTask('Posidet za komputerom');

deleteTask('make a bed');
changeTask('write a post', TODO);
addTask('asdf');;
addTask();

showList();