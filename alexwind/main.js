let emptyDoneList = true;

const Todo = {
    todoList : {
        vacuumCleaning : 'to Do',
        washDishes     : 'in Progress',
        TakeOutTrash   : 'in Progress', 
        KickAss        : 'in Progress',       
    },    
};

const Status = {
    TODO : 'to Do',
    INPROGRESS : 'in Progress' ,    
    DONE : 'Done',   
};

const addTask = (newTask, newStatus) => {
    Todo.todoList[newTask] = newStatus;
}

const changeStatus = (nameTask, newStatus) => { // смена статуса.
    if((typeof nameTask === 'string' && typeof newStatus === 'string')) {
         Todo.todoList[nameTask] = newStatus;
    } else {
        'Incorrect data type : expected string';
    };
};


const deleteTask = (name) => {
    delete Todo.todoList[name];
}

const showList = () => { //отображение списка задач.
    for (const keyTask in Todo.todoList) {
        if(Todo.todoList[keyTask] === Status.TODO) {
            console.log('"' + keyTask + '" : ' + Todo.todoList[keyTask]);            
        };
    };

    for (const keyTask in Todo.todoList) {
        if(Todo.todoList[keyTask] === Status.INPROGRESS) {
            console.log('"' + keyTask + '" : ' + Todo.todoList[keyTask]);            
        };
    };

    for (const keyTask in Todo.todoList) {
        if(Todo.todoList[keyTask] === Status.DONE) {
            console.log('"' + keyTask + '" : ' + Todo.todoList[keyTask]);
            emptyDoneList = false;
        };
    };
  
    if(emptyDoneList) {
        console.log('Nothing in done')
    }
};



const showListHard = () => { // отображение лист задач ( задача со звездочкой )
    
    for (const keyStatus in Status) {
        let emptyList = true;
        console.log(Status[keyStatus] + ':');

        for (const keyTask in Todo.todoList) {
            if(Todo.todoList[keyTask] === Status.TODO && Status.TODO === Status[keyStatus]) {
                console.log('   ' + keyTask);
                emptyList = false;
            };
        };
        for (const keyTask in Todo.todoList) {
            if(Todo.todoList[keyTask] === Status.INPROGRESS && Status.INPROGRESS === Status[keyStatus]) {
                console.log('   ' + keyTask);
                emptyList = false;
            };
        };
        for (const keyTask in Todo.todoList) {
            if(Todo.todoList[keyTask] === Status.DONE && Status.DONE === Status[keyStatus]) {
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
addTask("Coding", 'to');
changeStatus("vacuumCleaning", 'to Do');
changeStatus("TakeOutTrash", 'in Progress');
deleteTask("vacuumCleaning");
showList();
showListHard();







