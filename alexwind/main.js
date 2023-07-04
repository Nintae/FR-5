let emptyDoneList = true;

const Todo = {
    vacuumCleaning : 'to Do',
    washDishes     : 'in Progress',
    TakeOutTrash   : 'in Progress', 
    KickAss        : 'in Progress',  
};

const Statuses = {
    TODO : 'to Do',
    INPROGRESS : 'in Progress' ,    
    DONE : 'Done',   
};

const addTask = (newTask, newStatus) => {
    Todo[newTask] = newStatus;
}

let isNameTaskString = (typeof nameTask === 'string' && typeof newStatus === 'string');
let MessageInChangeStatus = 'Incorrect data type : expected string';

const changeStatus = (nameTask, newStatus) => { // смена статуса.
    if(isNameTaskString) {
         Todo[nameTask] = newStatus;
    } else {
        MessageInChangeStatus;
    };
};


const deleteTask = (name) => {
    delete Todo[name];
}



const showList = () => { //отображение списка задач.
    
    for (const keyTask in Todo) {
 
        if(Todo[keyTask] === Statuses.TODO) {
            console.log('"' + keyTask + '" : ' + Todo[keyTask]);            
        };
    };

    for (const keyTask in Todo) {
        if(Todo[keyTask] === Statuses.INPROGRESS) {
            console.log('"' + keyTask + '" : ' + Todo[keyTask]);            
        };
    };

    for (const keyTask in Todo) {
        if(Todo[keyTask] === Statuses.DONE) {
            console.log('"' + keyTask + '" : ' + Todo[keyTask]);
            emptyDoneList = false;
        };
    };
  
    if(emptyDoneList) {
        console.log('Nothing in done')
    }
};


const showListHard = () => { // отображение лист задач ( задача со звездочкой )
    
    for (const keyStatus in Statuses) {
        let emptyList = true;
        console.log(Statuses[keyStatus] + ':');

        for (const keyTask in Todo) {
            if(Todo[keyTask] === Statuses.TODO && Statuses.TODO === Statuses[keyStatus]) {
                console.log('   ' + keyTask);
                emptyList = false;
            };
        };
        for (const keyTask in Todo) {
            if(Todo[keyTask] === Statuses.INPROGRESS && Statuses.INPROGRESS === Statuses[keyStatus]) {
                console.log('   ' + keyTask);
                emptyList = false;
            };
        };
        for (const keyTask in Todo) {
            if(Todo[keyTask] === Statuses.DONE && Statuses.DONE === Statuses[keyStatus]) {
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







