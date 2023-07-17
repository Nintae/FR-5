const list = [ 
	{name: "learn home work", status: "In progress", priority: "low"}, 
    {name: "make a bed", status: "Done", priority: "high"},
    {name: "write a post", status: "To Do", priority: "mid"}
];

function addTask(name, priorityTask) {
    list.push( {
        name: name,
        status: "To Do",
        priority: priorityTask
    } )
};

function changeStatus(name, status) {
    let searchStatus = list.find((searchStatus) => searchStatus.name === name);
    searchStatus.status = status; 
};

function changePriority(name, priority) {
    let searchPriority = list.find((searchPriority) => searchPriority.name === name);
    searchPriority.priority = priority; 
};

function deleteTask(name) {
    let searchDelete = list.findIndex((searchDelete) => searchDelete.name === name);
    list.splice(searchDelete, 1);
};

function showTask() {
    let searchToDo = list.filter((status) => status.status === "To Do")
    console.log("To Do:");
    console.log(searchToDo);

    let searchInProgress = list.filter((status) => status.status === "In progress")
    console.log("In progress:");
    console.log(searchInProgress);

    let searchDone = list.filter((status) => status.status === "Done")
    console.log("Done:");
    console.log(searchDone);
};


addTask("go walk", "mid");
addTask("read book", "mid");
changeStatus("learn home work", "Done");
changeStatus("read book", "In progress");
changePriority("make a bed", "low");
deleteTask("make a bed");
showTask()

// console.log(list)