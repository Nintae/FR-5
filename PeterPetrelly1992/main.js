let toDoList = [
    "make a bed",
    "write a post",
    "create a new practice task",
]

function addTask(task){
    for (let key of toDoList){
        if (key === task){
            console.log("Такая задача уже существует");
            return;
        }
    }

    toDoList.push(task);
}

function deleteTask(task){
    let counterIndex = 0;
    for (let key of toDoList){
        if (key !== task){
            counterIndex++;
        } else {
            toDoList.splice(counterIndex,1);
            return;
        }
    }
    console.log("такой задачи нет")
}

function showTasks(){
    for (let key of toDoList)[
        console.log(key)
    ]
}

deleteTask("create a new practice task");
addTask("HomeWork")
showTasks();
