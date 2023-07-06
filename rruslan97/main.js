let toDolist = ['почитать', 'помыть посуду', 'помыть машину', 'посадить цветы'];

function addTask(task) {
    toDolist.push(task)
};


function deletedTask(task) {
    for (let i=0; i < toDolist.length; i+0) {
        if (toDolist[i] === task) {
            toDolist.splice(i, 1);
        } else if (toDolist[i] !== task) {
            i++;
        } else {
            console.log('Задача не найдена, проверьте правильность ввода задачи')
        }
    }
}

function showList(){
    for (const task of toDolist){
        console.log(task);
    }
};

addTask('убраться на кухне');
deletedTask('помыть посуду');
showList();

// console.log(toDolist);


