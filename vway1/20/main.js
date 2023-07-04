const toDo = {
	list: {
	"create a new practice task": "In Progress", 
	"make a bed": "Done", 
	"write a post": "To Do"
	},
addTask(name, status = "To Do") {
	this.list[name] = status;
},
deleteTask(name) {
	delete this.list[name];
},
changeStatus(name, status) {
	this.list[name] = status;
},
showList(name) {
	console.log("To do:");
	for (name in this.list) {
        if (this.list[name] === 'To Do')
		console.log("\t" + name);
		}

	console.log("In progress:");
	for (name in this.list) {
		if (this.list[name] === 'In Progress')
		console.log("\t" + name);
		}

	console.log("Done:");
	for (name in this.list) {
	    if (this.list[name] === 'Done')
		console.log("\t" + name);
		}	
}
};

let newAddTask = (name, status = "To Do") => {
	toDo.list[name] = status; 
}

let newShowList = (name) => {
	console.log("To do:");
	for (name in toDo.list) {
        if (toDo.list[name] === 'To Do') 
		console.log("\t" + name);
		}

	console.log("In progress:");
	for (name in toDo.list) {
		if (toDo.list[name] === 'In Progress') 
		console.log("\t" + name);
		}

	console.log("Done:");
	for (name in toDo.list) {
	    if (toDo.list[name] === 'Done')
		console.log("\t" + name);
		}	
}

newAddTask("go walk");
newShowList();
toDo.addTask("read book");
toDo.addTask("workout");
toDo.changeStatus('read book', "To Do");
toDo.changeStatus('workout', "In Progress");
toDo.deleteTask("create a new practice task");
toDo.changeStatus('make a bed', "Done");
toDo.showList();