const toDoList = ['убраться в комнате', 'сделать завтрак', 'почистить зубы'];

let num = 1;

function addTask(task) {
  toDoList.push(task[0].toUpperCase() + task.slice(1))
};

function deleteTask(task) {
  index = toDoList.indexOf(task);
  toDoList.splice(index, 1)
};

function log() {
 for (const task of toDoList){
   console.log(`Task (${num++}) ${task}.`);
 }
};

addTask('купить желудь');
addTask('сесть на шпагат')
deleteTask('почистить зубы')
log();
