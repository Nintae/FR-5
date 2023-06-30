const DONE = 'Done';
const IN_PROGRESS = 'In Progress';
const TO_DO = 'To Do';
const toDoList = {
  toDo: {
    'create a new practice task': IN_PROGRESS,
    'make a breakfast': DONE,
    'take a shower': DONE,
    'go to coffee': TO_DO,
  },
  addTask(task, status) {
    if (this.toDo[task] === undefined) {
      this.toDo[task] = status;
      console.log('This task is added');
    } else {
      console.log('This task alredy exists');
    }
  },
  deleteTask(task) {
    if (this.toDo[task] !== undefined) {
      delete this.toDo[task];
      console.log('This task is deleted');
    } else {
      console.log('This task not found');
    }
  },
  changeStatus(task, status) {
    if (!this.toDo[task]) {
      console.log('This task not found');
      this.addTask(task, status);
    } else if (this.toDo[task] === status) {
      console.log('This task has same status');
    } else {
      this.toDo[task] = status;
      console.log('Status changed');
      console.log(`"${task} : ${status}"`);
    }
  },
  showList() {
    console.log('\n');
    console.log(`All tasks in ${TO_DO}: `);
    let taskToDo = 0;
    for (const toDo in this.toDo) {
      if (this.toDo[toDo] === TO_DO) {
        taskToDo++;
        console.log(`"${toDo} : ${this.toDo[toDo]}"`);
      }
    }
    if (taskToDo === 0) {
      console.log(`Nothing is ${TO_DO}`);
    }
    console.log('\n');
    console.log(`All tasks in ${IN_PROGRESS}: `);
    let taskInProgress = 0;
    for (const toDo in this.toDo) {
      if (this.toDo[toDo] === IN_PROGRESS) {
        taskInProgress++;
        console.log(`"${toDo} : ${this.toDo[toDo]}"`);
      }
    }
    if (taskInProgress === 0) {
      console.log(`Nothing is ${IN_PROGRESS}`);
    }
    console.log('\n');
    console.log(`All tasks in ${DONE}: `);
    let taskDone = 0;
    for (const toDo in this.toDo) {
      if (this.toDo[toDo] === DONE) {
        taskDone++;
        console.log(`"${toDo} : ${this.toDo[toDo]}"`);
      }
    }
    if (taskDone === 0) {
      console.log(`Nothing is ${DONE}`);
    }
  },
  showListAdvanced() {
    let toDoString = '';
    let progressString = '';
    let doneString = '';
    for (const toDo in this.toDo) {
      if (this.toDo[toDo] === TO_DO) {
        toDoString += `      ${toDo} \n `;
      }
      if (this.toDo[toDo] === IN_PROGRESS) {
        progressString += `     ${toDo} \n `;
      }
      if (this.toDo[toDo] === DONE) {
        doneString += `     ${toDo} \n `;
      }
    }
    console.log(`\n ${TO_DO}: `);
    if (toDoString.length === 0) {
      console.log('-');
    } else {
      console.log(toDoString);
    }
    console.log(`\n ${IN_PROGRESS}: `);
    if (progressString.length === 0) {
      console.log('-');
    } else {
      console.log(progressString);
    }
    console.log(`\n ${DONE}: `);
    if (doneString.length === 0) {
      console.log('-');
    } else {
      console.log(doneString);
    }
  },
};

toDoList.addTask('clean the house', TO_DO); // Добавление таски
toDoList.addTask('make a breakfast', DONE); // Проверка добавления существующей таски
toDoList.addTask('take a shower', TO_DO); // Проверка добавления существующей таски с другим статусом
toDoList.deleteTask('go to coffee'); // Удаление таски
toDoList.deleteTask('watch a movie'); // Удаление не существующей таски
toDoList.changeStatus('watch a movie', TO_DO); // Изменение статуса несуществующей таски
toDoList.changeStatus('make a breakfast', DONE); // Изменение статуса на тот же статус
toDoList.changeStatus('create a new practice task', DONE); // Изменение статуса
toDoList.showList();
toDoList.showListAdvanced();
