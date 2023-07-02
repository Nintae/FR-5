// function sum(a, b) {
//     return a + b;
// }
// console.log(sum(1, 2));

// const sum_arrow = (a, b) => a + b;
// console.log(sum_arrow(1, 2));

// let sum_ = (a, b) => {
//     if (!a || !b) {
//         return undefined;
//     }
//     return a + b;
// }

// console.log( sum_(1) );


const list = {
    "create a new practice task": "in progress",
    "make a bed": "done",
    "write a post": "to do",
};


const changeStatus = (task, status) => list[task] = status;

const addTask = (task) => list[task] = "to do";

const deleteTask = (task_key) => delete(list[task_key]);

const showList = () => {
    if (Object.keys(list).length == 0) {
        console.log("There is nothing to do");
        return;
    }
    let toDoChecker = false;
    let inProgressChecker = false;
    let DoneChecker = false;

    console.log("to do:");
    for (let key in list) {
        if (list[key] == "to do") {
            console.log("\t" + "\"" + key + "\"");
            toDoChecker = true;
        }
    }
    if (!toDoChecker) {
        console.log('-');
    }

    console.log("in progress:");
    for (let key in list) {
        if (list[key] == "in progress") {
            console.log("\t" + "\"" + key + "\"");
            inProgressChecker = true;
        }
    }
    if (!inProgressChecker) {
        console.log('-');
    }

    console.log("done:");
    for (let key in list) {
        if (list[key] == "done") {
            console.log("\t" + "\"" + key + "\"");
            DoneChecker = true;
        }
    }
    if (!DoneChecker) {
        console.log('-');
    }
}

changeStatus("write a post", "done");
addTask('have a walk');
addTask('do strada');
changeStatus('do strada', 'done');
deleteTask('have a walk');

showList();