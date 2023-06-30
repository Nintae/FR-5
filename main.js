const list = {
    'run': "done",
}
function addTask (name,status) {
    list[name] = status;
}
function changeStatus (name,status) {
    list[name] = status;
}
function deleteTask (name) {
    delete list[name];
}
function showMessage () {
    console.log('TO DO:');
    for (const name in list) {
        if (list[name] === 'to do') {
            console.log(name);
        }
    }
    console.log('DONE:');
    for (const name in list) {
        if (list[name] === 'done') {
            console.log(name);
        }

    }
    console.log('IN PROGRESS:');
    for (const name in list) {
        if (list[name] === 'in progress') {
            console.log(name);
        }

    }
}
addTask('run','to do');
addTask('swim','done');
addTask('sleep','in progress');
changeStatus('sleep','done');
showMessage();