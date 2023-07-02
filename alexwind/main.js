let emptyDoneList = true;

const toDo = {
    todoList : {
        vacuumCleaning : 'to Do',
        washDishes     : 'Done',
        TakeOutTrash   : 'in Progress', 
        KickAss        : 'Done',       
    },    
};

const Status = {
    TODO : 'to Do',
    INPROGRESS : 'in Progress' ,    
    DONE : 'Done',   
};

const addTask = (newTask, newStatus) => {
    toDo.todoList[newTask] = newStatus;
}

const changeStatus = (nameTask, newStatus) => { // смена статуса.
    if((typeof nameTask === 'string' && typeof newStatus === 'string')) {
         toDo.todoList[nameTask] = newStatus;
    } else {
        'Incorrect data type : expected string';
    };
};


const deleteTask = (name) => {
    delete toDo.todoList[name];
}

const showList = () => { //отображение списка задач.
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

const showListHard = () => { // отображение лист задач ( задача со звездочкой )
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
        };    
    };
};  

addTask("Clearing", 'Ready');
addTask("Coding", 'in Progress');
changeStatus("vacuumCleaning", 'Done');
changeStatus("TakeOutTrash", 'Done');
deleteTask("vacuumCleaning");
showList();
showListHard();







