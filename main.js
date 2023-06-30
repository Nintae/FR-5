const done = 'done';
const progress = 'in progress'
const todo = 'to do'

const list = {
	'create a new practice task': 'in progress', 
	'make a bed': 'done', // задача 'заправить кровать' в статусе 'Готово'
	'write a post': 'to do'
};

function addTask(task, status) {
    if ((task == undefined || '' ) && (status == undefined || '')) {
        console.log('Укажите название задачи и ее статус')
    } else if (status == undefined || '' ) {
      console.log(task + ' - укажите статус для новой задачи')
    }
    else if 
        (!(task in list )) {
            list[task] = status;
            return list;
    }
}


function deleteTask(task) {
    if (task in list) {
        delete list[task];
        return list;
    } else console.log(task + ' - Такой задачи нет в списке, проверьте имя')
};

function changeTask(task, status) {
    if (task in list) {
        list[task] = status;
        return list;
    } else console.log(task + ' - Такой задачи нет в списке, проверьте имя');
}

function showList() {
    let doneEmpty = false;
    console.log( '\n' + todo + ':')
    
    for(let key in list) {
        if (list[key] == todo) {
            console.log('    "'+ key + '"')  
        }
    } 
    console.log('\n' + progress + ':')
    for(let key in list) {
        if (list[key] == progress) {
            console.log('    "'+ key + '"')  
        }
    }
    console.log('\n' + done + ':')
    for(let key in list) {
        if (list[key] == done) {
            console.log('    "'+ key + '"')
            doneEmpty = true; 
        } 
    }
    if (!doneEmpty) {
        console.log('\n Ничего не сделано');
    } 
}
    

addTask('to wash', progress);
addTask('to run');
addTask('Posidet za komputerom');

deleteTask('make a bed');
changeTask('write a postfr', done);
changeTask('write a post', done);
addTask('asdf');;
addTask();

showList();