let emptyDoneList = true;

const toDo = {
    todoList : {
        vacuumCleaning : 'to Do',
        washDishes     : 'in Progress',
        TakeOutTrash   : 'in Progress', 
        KickAss        : 'Ready',       
    },    
};

const Status = {
    TODO : 'to Do',
    INPROGRESS : 'in Progress' ,    
    DONE : 'Done',   
    READY : 'Ready',
};

function addTask(newTask, newStatus) { // добавление задачи.
    toDo.todoList[newTask] = newStatus;
};

function changeStatus(nameTask, newStatus) { // смена статуса.
    if((typeof nameTask === 'string' && typeof newStatus === 'string')) {
         return toDo.todoList[nameTask] = newStatus;
    } else {
        return 'Incorrect data type : expected string';
    };
};

function deleteTask(name) { // удаление задачи.
    delete toDo.todoList[name];
};

function showList() { //отображение списка задач.
    for (const keyTask in toDo.todoList) {
        if(toDo.todoList[keyTask] === Status.TODO) {
            console.log('"' + keyTask + '" : ' + toDo.todoList[keyTask]);
        };
    };

    for (const keyTask in toDo.todoList) {
        if(toDo.todoList[keyTask] === Status.INPROGRESS) {
            console.log('"' + keyTask + '" : ' + toDo.todoList[keyTask]);
        };
    };

    for (const keyTask in toDo.todoList) {
        if(toDo.todoList[keyTask] === Status.DONE) {
            console.log('"' + keyTask + '" : ' + toDo.todoList[keyTask]);
            emptyDoneList = false;
        };
    };
  
    if(emptyDoneList) {
        console.log('Nothing in done')
    }
};

let emptyList = true;

function showListHard() {
    for (const keyStatus in Status) {
        console.log(Status[keyStatus] + ':');

        for (const keyTask in toDo.todoList) {
            if(toDo.todoList[keyTask] === Status.TODO && Status.TODO === Status[keyStatus]) {
                console.log('   ' + keyTask);
                emptyList = false;
            };
        };
        for (const keyTask in toDo.todoList) {
            if(toDo.todoList[keyTask] === Status.INPROGRESS && Status.INPROGRESS === Status[keyStatus]) {
                console.log('   ' + keyTask);
                emptyList = false;
            };
        };
        for (const keyTask in toDo.todoList) {
            if(toDo.todoList[keyTask] === Status.DONE && Status.DONE === Status[keyStatus]) {
                console.log('   ' + keyTask);
                emptyList = false;
            };
        };
     
        if(emptyList) {
            console.log('-');
        }

        // for ( const keyTask in toDo.todoList) {
        //     if(toDo.todoList[keyTask] === Status[keyStatus]) {
        //         console.log(`    "${keyTask}"`);      
        //     };          
        //     if(Status.DONE !== toDo.todoList[keyTask]) {
        //         console.log('-');
        //     };
        //     console.log('');
        // };  
    };
};

addTask("Clearing", 'Done');
addTask("Coding", 'Done');
changeStatus("vacuumCleaning", 'Done');
changeStatus("TakeOutTrash", 'in Progress');
deleteTask("vacuumCleaning");
showList();
showListHard();








