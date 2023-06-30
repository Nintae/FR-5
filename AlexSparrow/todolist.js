const todo = {
    'почитать статью': 'To do',
    'сделать задание todo Strada': 'In Progress',
    'сделать рефакторинг после code review': 'Done',
    'обучение в Strada': 'In Progress',
    'ерунда всякая': 'In Progress',
};

function addTask(task, state) {
    todo[task] = state;
};

function changeStatus(task, state) {
    todo[task] = state;
};

function deleteTask(task) {
    delete todo[task];
};

function showList() {
    const TODO = 'To do';
    const IN_PROGRESS = 'In Progress';
    const DONE = 'Done';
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
addTask('погулять с собакой', 'To do');
addTask('спланировать выходные', 'To do');
changeStatus('сделать задание todo Strada', 'Done');
deleteTask('ерунда всякая', 'In Progress');
showList()
