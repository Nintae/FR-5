const list = {
    "create a new practice task": "In Progress", 
	"make a bed": "In Progress",
	"write a post": "In Progress",
};


function addTask(newTask) {
    list[newTask] = "In Progress";
}
addTask('go to bed at 12');
addTask('read a book');
addTask('read a smurf');
addTask('read a snikers');
addTask('read a rich');


function changeStatus(task, newStatus) {
    list[task] = newStatus;
}
changeStatus("write a post", "To Do");
changeStatus("read a book", "Done");
changeStatus("read a smurf", "In Progress");
changeStatus("read a rich", "To Do");


function deleteTask(deleteTask) {
    delete list[deleteTask];
}
deleteTask("make a bed");


function showList() {
    for (const key in list) {
        if (list[key] == 'To Do') {
            console.log(`"${key}" : ${list[key]}`);
        }
    }
    for (const key in list) {
        if (list[key] == 'In Progress') {
            console.log(`"${key}" : ${list[key]}`)
        }
    }
    for (const key in list) {
        if (list[key] == 'Done') {
            console.log(`"${key}" : ${list[key]}`);
        }
    }
}
showList();
