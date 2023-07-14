const TODO_LIST = ["Встать с кровати", "Умыться", "Позавтракать", "Поучиться"];

function showList(){
    for(let task of TODO_LIST) {
        console.log(task)
    }
}

function addTask (task) {
    TODO_LIST.push(task)
}

function deletedTask() {
    TODO_LIST.shift()
}

addTask('Run');
deletedTask();
showList();