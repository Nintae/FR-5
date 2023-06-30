const toDo = {
	list: {
    "create a new practice task": "In Progress",  // в процессе
	"to study STRADA": " In Progress",
    "make a bed": "Done", // задача "заправить кровать" в статусе "Готово"
	"wash up" : "Done",
    "write a post": "To Do",  // надо сделать
    "buy food" : "To Do"
},

addTask (name, status) {
    this.list[name] = status;
},

deleteTask (del) {
    delete toDo.list[del];
},

changeStatus (task, status) {
    if (toDo.list[task]) {
        toDo.list[task] = status;
    }
},

// showList() {
//     for (key in toDo.list){
//         console.log(key+ ':' + toDo.list[key]);
//     }
// }

showList() {
    let ToDo = "To Do:";
    let inProgress = "In Progress:";
    let done = "Done:";

   for (key in toDo.list) {
    if (toDo.list[key] === 'To Do') {
        ToDo +=`\t \n  "${key}"`
    }
    else if (toDo.list[key] === 'In Progress') {
        inProgress +=`\t \n  "${key}"`
    }
    else if (toDo.list[key] === 'Done') {
        done +=`\t \n  "${key}"`
    }
   }
   console.log(ToDo);
   console.log(inProgress);
   console.log(done);

}
};

toDo.addTask ("newTask", "In Progress");
toDo.deleteTask('create a new practice task');
toDo.changeStatus("wash up", "In Progress");
toDo.showList();

