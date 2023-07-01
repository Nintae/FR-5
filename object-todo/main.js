const STATUS = {
	TO_DO: 'To DO',
	IN_PROGRESS: 'In Progress',
	DONE: 'Done',
}

const todo = {
	list: {
		"have a launch": STATUS.TO_DO,
		"learn js": STATUS.IN_PROGRESS,
		"take a rest": STATUS.TO_DO,
	}
};

function showList() {

	let toDoList = '';
	let inProgressList = '';
	let doneList = '';

	let emptyToDoList = true;
	let emptyInProgressList = true;
	let emptyDoneList = true;

	for(const status in todo.list){
		if(todo.list[status] === STATUS.TO_DO){
			toDoList += `${status}` + '\n';	
			emptyToDoList = false;
		}
	}

	if(emptyToDoList){
		toDoList = `Nothing in ${STATUS.TO_DO}` + "\n";
	}

	for(const status in todo.list){
		if(todo.list[status] === STATUS.IN_PROGRESS){
			inProgressList += `${status}` + '\n';
			emptyInProgressList = false;
		}
	}

	if(emptyInProgressList){
		inProgressList = `Nothing in ${STATUS.IN_PROGRESS}` + "\n";
	}

	for(const status in todo.list){
		if(todo.list[status] === STATUS.DONE){
			doneList += `${status}` + '\n';
			emptyDoneList = false;
		}
	}
	
	if(emptyDoneList){
		doneList = `Nothing in ${STATUS.DONE}` + "\n";
	}
	
	console.log(`\nTo Do: \n${toDoList}`)
	console.log(`In Progress: \n${inProgressList}`)
	console.log(`Done: \n${doneList}`)
};

function addTask(task, status) {
	todo.list[task] = status;
};

function changeTaskStatus(task, status) {
	if(task in todo.list){
		todo.list[task] = status;
	}
	else{
		console.log(`The task: ${task} is not exist`)
	}
};

function checkTaskExist(task){
	if(task in todo.list){
		console.log(`The task is exist! Here is the value: ${task}`)
	}
	else{
		console.log(`Task with name: "${task}" is not exist in list.\rMaybe task is deleted!`)
	}
}

function deleteTask(task) {
	if(task in todo.list){
		delete todo.list[task];
	}
	else{
		console.log(`The task: ${task} is not deleted! because it's not exist in list`)
	}
}
changeTaskStatus('have a launch', STATUS.IN_PROGRESS)
changeTaskStatus('learn js', STATUS.DONE)
changeTaskStatus('take a rest', STATUS.IN_PROGRESS)
addTask('help to strada students', STATUS.TO_DO)
deleteTask('learn js')
showList()
checkTaskExist("learn js")