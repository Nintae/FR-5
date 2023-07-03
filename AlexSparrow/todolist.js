const TODO = 'To do';
const IN_PROGRESS = 'In Progress';
const DONE = 'Done';

const todo = {
    'почитать статью': TODO,
    'сделать задание todo Strada': IN_PROGRESS,
    'сделать рефакторинг после code review': DONE,
    'обучение в Strada': IN_PROGRESS,
    'ерунда всякая': IN_PROGRESS,
};

function addTask(task, state) {
    if (!(task in todo)) {
        todo[task] = state;
        console.log('Добавлена новая задача, теперь вы можете поменять ее статус');
    } else {
        console.log('Такая задача уже существует!');
    }
};

function changeStatus(task, state) {
    todo[task] = state;
};

function deleteTask(task) {
    delete todo[task];
};

function showList() {
    let todoResult = '',
        inprogressResult = '',
        doneResult = '';
    for (const key in todo) {
        switch (todo[key]) {
            case TODO:
                todoResult += `\t${key}\n`;
                break;
            case IN_PROGRESS:
                inprogressResult += `\t${key}\n`;
                break;
            case DONE:
                doneResult += `\t${key}\n`;
                break;
            default:
                console.log('Задач не найдено');
        };
    };
    console.log(`
    ${TODO}:
    ${todoResult.length !== 0 ? todoResult : `\tNothing is '${TODO}'`}
    ${IN_PROGRESS}
    ${inprogressResult.length !== 0 ? inprogressResult : `\tNothing is '${IN_PROGRESS}'`}
    ${DONE}
    ${doneResult.length !== 0 ? doneResult : `\tNothing is '${DONE}'`}
  `);
};


addTask('погулять с собакой', TODO);
addTask('спланировать выходные', TODO);
changeStatus('сделать задание todo Strada', DONE);
deleteTask('ерунда всякая', IN_PROGRESS);
showList();
