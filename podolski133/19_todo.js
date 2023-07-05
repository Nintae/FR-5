const IN_PROGRESS = 'In Progress';
const DONE = 'Done';
const TO_DO = 'To Do';

const todo = {
  'создайте новое практическое задание': IN_PROGRESS,
  'застелите постель': DONE,
  'написать сообщение': TO_DO
};

const addTask = (task, status) => {
  if (!(task in todo)) {
    todo[task] = status;
  } else {
    console.log('Такая задача уже есть!');
  }
};

const changeStatus = (task, status) => {
  if (task in todo) {
    todo[task] = status;
  } else {
    console.log('Такой задачи нет в списке!');
  }
};

const deleteTask = (task) => {
  if (task in todo) {
    delete todo[task];
  } else {
    console.log('Такой задачи нет в списке, поэтому ее нельзя удалить!');
  }
};

function showList() {
  let todoResult = '',
    inprogressResult = '',
    doneResult = '';
  for (const key in todo) {
    switch (todo[key]) {
      case TO_DO:
        todoResult += `\t${key}\n`;
        break;
      case IN_PROGRESS:
        inprogressResult += `\t${key}\n`;
        break;
      case DONE:
        doneResult += `\t${key}\n`;
        break;
      default:
        console.log('Задач не найдено!');
    };
  };
  console.log(`
  ${TO_DO}: \n${todoResult.length !== 0 ? todoResult : `\tNothing is '${TO_DO}'`}
  ${IN_PROGRESS}: \n${inprogressResult.length !== 0 ? inprogressResult : `\tNothing is '${IN_PROGRESS}'`}
  ${DONE}: \n${doneResult.length !== 0 ? doneResult : `\tNothing is '${DONE}'`}
  `);
};

addTask('догнать поток в обучении', TO_DO);

deleteTask('что то удалить', IN_PROGRESS);

changeStatus('сделать список дел по объектам', DONE);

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