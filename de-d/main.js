const IN_PROGRESS = 'In Progress';
const DONE = 'Done';
const TO_DO = 'To Do';

const todoList = [
    { name: 'Заправить кровать', status: IN_PROGRESS },
    { name: 'Умыться', status: DONE },
    { name: 'Позавтракать', status: IN_PROGRESS },
];

function addTask(todoList, position, name, status) {
    const taskExists = todoList.find(task => task.name === name);
    if (taskExists) {
        console.log(`Ошибка добавления задачи.\nЗадача "${name}" уже существует\n`);
    } else {
        todoList.splice(position, 0, { name: name, status: status });
    }
}

function deleteTask(todoList, index, name) {
    const taskExists = todoList.find(task => task.name === name);
    const taskIndex = todoList.findIndex(task => task.name === name);
    if (taskExists) {
        todoList.splice(taskIndex, 1);
    } else {
        console.log(`Ошибка удаления задачи.\nЗадача "${name}" не существует\n`);
    }
}

function changeStatus(todoList, index, status) {
    const task = todoList[index];
    if (task) {
        task.status = status;
    } else {
        console.log(`Ошибка изменения статуса задачи.\nЗадача с индексом "${index}" не существует\n`);
    }
}

function showTodoList() {
    let todoResult = '';
        inprogress = '';
        done = '';
    for (const task of todoList) {
        if (task.status === TO_DO) {
            todoResult += `\t${task.name}\n`;
        } else if (task.status === IN_PROGRESS) {
            inprogress += `\t${task.name}\n`;
        } else {
            done += `\t${task.name}\n`;
        }
    }
    console.log(`
    ${TO_DO}:
    ${todoResult.length !== 0 ? todoResult : '\tНет запланированых задач\n'}
    ${IN_PROGRESS}:
    ${inprogress.length !== 0 ? inprogress : '\tНет задач в процессе выполнения\n'}
    ${DONE}:
    ${done.length !== 0 ? done : '\tНет завершенных задач\n'}
    `);
}
addTask(todoList, 0, 'Выпить воды', DONE);
addTask(todoList, 0, 'Выпить воды', DONE);
deleteTask(todoList, 2, 'Позdsdавтракать');
changeStatus(todoList, 4, IN_PROGRESS);
changeStatus(todoList, 2, DONE);
showTodoList();
