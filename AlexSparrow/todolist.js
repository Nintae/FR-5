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
    console.log(TODO + ':')
    for (const key in todo) {
        if (todo[key] === TODO) {
            console.log(`\t"${key}"`);
        }
    }
    console.log(IN_PROGRESS + ':')
    for (const key in todo) {
        if (todo[key] === IN_PROGRESS) {
            console.log(`\t"${key}"`);
        }
    }
    console.log(DONE + ':')
    for (const key in todo) {
        if (todo[key] === DONE) {
            console.log(`\t"${key}"`);
        }
    }
    console.log('\n')
};


showList();
addTask('погулять с собакой', TODO);
addTask('спланировать выходные', TODO);
changeStatus('сделать задание todo Strada', DONE);
changeStatus('спланировать выходные', DONE);
deleteTask('ерунда всякая', IN_PROGRESS);
addTask('погулять с собакой', DONE);
showList();
