const DOESNT_EXIST_MESSAGE = 'This task does not exist';

const STATUSSES = {
    TODO : 'To do',
    IN_PROGRESS : 'In progress',
    DONE : 'Done', 
}

const PRIORITY = {
    HIGH: 'high',
    LOW: 'low',
}

const TodoList = [
    {name: 'Relax',  status:   STATUSSES.TODO, priority:  PRIORITY.HIGH},
    {name: 'Code',   status:   STATUSSES.DONE, priority:  PRIORITY.HIGH},
    {name: 'Eat',    status:   STATUSSES.DONE, priority:  PRIORITY.LOW},
    {name: 'Sleep',  status:   STATUSSES.TODO, priority:  PRIORITY.HIGH},
    {name: 'Repeat', status:   STATUSSES.TODO, priority:  PRIORITY.LOW},    
];

const AddTaskInTodolist = (addTask, addStatus, addPriority) => {
    
    const AddTask = TodoList.find(task => task.name === addTask);    
    const NewTask = {
        name:     addTask,
        status:   addStatus,
        priority: addPriority,
    }
  
    if(!AddTask) {
        TodoList.push(NewTask);
    };
};

const isTask = (NewTask) => {

    const isTask = TodoList.find(task => task.name === NewTask); 
    
    if(!isTask) {
        console.log(DOESNT_EXIST_MESSAGE);
    };
};

const DeleteTaskFromTodolist = (taskForDelete) => {

    if(isTask(taskForDelete)) {
        return true;
    } else {
        const isTask = TodoList.find(task => task.name === taskForDelete); 
        const FindIndex = TodoList.indexOf(isTask);

        TodoList.splice(FindIndex, 1);
    };
};

const ChangeTaskStatus = (taskForChangeStatus, ChangeStatus) => {

    if(isTask(taskForChangeStatus)) {
        return true;
    } else {
        const FindTask = TodoList.find(task => task.name === taskForChangeStatus); 
    
        FindTask.status = ChangeStatus
    };
};

const ChangeTaskPriority = (taskForChangePriority, ChangePriority) => {

    if(isTask(taskForChangePriority)) {
        return true;
    } else {
        const FindTask = TodoList.find(task => task.name === taskForChangePriority); 
        
        FindTask.priority = ChangePriority
    };
};



const ShowTaskWithSort = (field) => {
     Sorted = TodoList.sort((Task1, Task2) => Task1[field] > Task2[field] ? 1 : -1);
}

DeleteTaskFromTodolist('Sleep');
AddTaskInTodolist('Walking', 'To do', 'low');
ChangeTaskStatus('Code', 'Done');
ShowTaskWithSort('priority');
ChangeTaskPriority('Relax', 'low');
console.log(TodoList);



/* проверка на нижний регистр */

