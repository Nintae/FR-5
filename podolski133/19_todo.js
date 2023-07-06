const STATUSES = {
  IN_PROGRESS: 'In Progress',
  DONE: 'Done',
  TO_DO: 'To Do'
};

const TODO_LIST = {
  'создайте новое практическое задание': STATUSES.IN_PROGRESS,
  'застелите постель': STATUSES.DONE,
  'написать сообщение': STATUSES.TO_DO
};

const addTask = (task, status) => {
  if (!(task in TODO_LIST)) {
    TODO_LIST[task] = status;
  } else {
    console.log('Такая задача уже есть!');
  }
};

const changeStatus = (task, status) => {
  if (task in TODO_LIST) {
    TODO_LIST[task] = status;
  } else {
    console.log('Такой задачи нет в списке!');
  }
};

const deleteTask = (task) => {
  if (task in TODO_LIST) {
    delete TODO_LIST[task];
  } else {
    console.log('Такой задачи нет в списке, поэтому ее нельзя удалить!');
  }
};

function showList() {
  let todoResult = '',
    inprogressResult = '',
    doneResult = '';
  for (const key in TODO_LIST) {
    switch (TODO_LIST[key]) {
      case STATUSES.TO_DO:
        todoResult += `\t${key}\n`;
        break;
      case STATUSES.IN_PROGRESS:
        inprogressResult += `\t${key}\n`;
        break;
      case STATUSES.DONE:
        doneResult += `\t${key}\n`;
        break;
      default:
        console.log('Задач не найдено!');
    };
  };
  console.log(`
  ${STATUSES.TO_DO}: \n${todoResult.length !== 0 ? todoResult : `\tNothing is '${STATUSES.TO_DO}'`}
  ${STATUSES.IN_PROGRESS}: \n${inprogressResult.length !== 0 ? inprogressResult : `\tNothing is '${STATUSES.IN_PROGRESS}'`}
  ${STATUSES.DONE}: \n${doneResult.length !== 0 ? doneResult : `\tNothing is '${STATUSES.DONE}'`}
  `);
};

addTask('догнать поток в обучении', STATUSES.TO_DO);

deleteTask('что то удалить', STATUSES.IN_PROGRESS);

changeStatus('сделать список дел по объектам', STATUSES.DONE);

showList();



// Было изначально так:


// const IN_PROGRESS = 'In Progress';
// const DONE = 'Done';
// const TO_DO = 'To Do';

// const todo = {
//   'создайте новое практическое задание': IN_PROGRESS,
//   'застелите постель': DONE,
//   'написать сообщение': TO_DO
// };

// function addTask(task, status) {
//   if (!(task in todo)) {
//     todo[task] = status;
//   } else {
//     console.log('Такая задача уже есть!');
//   }
// };

// function changeStatus(task, status) {
//   todo[task] = status;
// };

// function deleteTask(task) {
//   delete todo[task];
// };

// function showList() {
//   let todoResult = '',
//     inprogressResult = '',
//     doneResult = '';
//   for (const key in todo) {
//     switch (todo[key]) {
//       case TO_DO:
//         todoResult += `\t${key}\n`;
//         break;
//       case IN_PROGRESS:
//         inprogressResult += `\t${key}\n`;
//         break;
//       case DONE:
//         doneResult += `\t${key}\n`;
//         break;
//       default:
//         console.log('Задач не найдено!');
//     };
//   };
//   console.log(`
//   ${TO_DO}: \n${todoResult.length !== 0 ? todoResult : `\tNothing is '${TO_DO}'`}
//   ${IN_PROGRESS}: \n${inprogressResult.length !== 0 ? inprogressResult : `\tNothing is '${IN_PROGRESS}'`}
//   ${DONE}: \n${doneResult.length !== 0 ? doneResult : `\tNothing is '${DONE}'`}
//   `);
// };

// addTask('догнать поток в обучении', TO_DO);

// deleteTask('что то удалить', IN_PROGRESS);

// changeStatus('сделать список дел по объектам', DONE);

// showList();