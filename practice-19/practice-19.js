const toDo = {
    list: {
        "сходить на тренировку": "to do",
        "закончить работу": "in progress",
        "прочитать урок 18": "done",
        "сделать ген уборку": "to do",
    },
    add(task) {
        if (task in toDo.list) {
            console.log("такая задача уже есть");
        } else {
            this.list[task] = "to do";
        }
    },
    delete(task) {
        if (task in toDo.list) {
        delete this.list[task];
        } else {
            console.log("такой задачи не существует");
        }
    },
    change(task, status) {
        if (task in toDo.list) {
            this.list[task] = status;
        } else {
            console.log("такой задачи не существует");
        }

    },
};

function changeStatus(task, status) {
    toDo.change(task, status);
};
function addTask (task) {
    toDo.add(task);
};
function deleteTask(task) {
    toDo.delete(task);
};
function showList() {
    console.log("to do:");
     for (const task in toDo.list) {
        if (toDo.list[task] == "to do") {
            console.log("\t" + task);
        };
     };
     console.log("in progress:")
     for (const task in toDo.list) {
        if (toDo.list[task] == "in progress") {
            console.log("\t" + task);
        };
     };
     console.log("done:");
     let isDone = false;
     for (const task in toDo.list) {
        if (toDo.list[task] == "done") {
            isDone = true;
            console.log("\t" + task);
        }; 
    };
     if (!isDone) {
      console.log("\t" + "Ничего не сделано");
        };
     };
   


changeStatus("сходить на тренировку", "done");
addTask("купить продукты");
addTask("полить цветы");
deleteTask("pewpew");
deleteTask("сделать ген уборку");
showList();
deleteTask("сходить на тренировку");
deleteTask("прочитать урок 18");
showList();