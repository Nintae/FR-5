const STATUSES = {
    TODO: 'Todo',
    PROGRESS: 'In progress',
    DONE: 'Done'
};


const PRIORITY = {
    HIGH: 'high',
    LOW: 'low'
};

const list = [ 
    {name: 'Сделать пост в инстаграмм', status: STATUSES.PROGRESS, priority: PRIORITY.LOW }, 
    {name: 'Починить двигатель', status: STATUSES.DONE, priority: PRIORITY.HIGH} 
];

const addTask = (task, status, priority) => {
    const tsk = list.find(key => key.name === task);
    if (!tsk) {
      list.push({ name: task, status: status, priority: priority }); 
      return
    } else {
      console.log(`Задача "${task}" уже существует`)
    }
  }

const changeTask = (task, status, priority) => {
    let srchVal = list.findIndex((number) => number.name === task);

    if (!task && !status && !priority) {
        console.log('Введите имя задачи, статус и приоритет');
    } else if (!task) {
        console.log('Введите имя задачи');
    } else if (!status && !priority) {
        console.log('Введите статус и приоритет для изменяемой задачи');
    } else {
        if (srchVal) {
            list[srchVal].status = status;
            list[srchVal].priority = priority;
        }
    }
    
};

const deleteTask = (task) => {
    const index = list.findIndex((item) => item.name === task);
    if (index !== -1) {
        list.splice(index, 1);
        console.log('Удалена задача - ' + task);
    } else {
        console.log('Нет задачи с таким именем - ' + task);
    }
}



const showTask = (status) => {
    let taskHasStatus = false;
    const showArr = list.filter(item => item.status === status);
    showArr.forEach(item => {
        console.log(`\t${item.name} - ${item.priority} priority`);
        taskHasStatus = true;
    });
    if (!taskHasStatus) {
        console.log(`\tНет задач со статусом ${status}`);
    }
}


const showList = () => {
    for (let key in STATUSES) {
        console.log(STATUSES[key] + ':');
        showTask(STATUSES[key]);
    }
}

addTask('Сходить на тренировку', STATUSES.TODO, PRIORITY.LOW);
addTask('Сходить на тренировку', STATUSES.TODO, PRIORITY.HIGH);

changeTask('Сходить на тренировку', STATUSES.PROGRESS, PRIORITY.HIGH);
deleteTask('Сделать пост в инстаграмм');
deleteTask('Пробная задача для удаления');
addTask('Поехать на рыбалку', STATUSES.TODO, PRIORITY.LOW);
addTask('Поехать на рыбалку', STATUSES.TODO, PRIORITY.HIGH);

showList();
