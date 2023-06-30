const PROGRESS = {
	TO_DO: 'To Do',
	IN_PROGRESS: 'In Progress',
	DONE: 'Done',
};


const mainObject = {
	"create a new practice task": PROGRESS.IN_PROGRESS, 
	"make a bed": PROGRESS.DONE, 
	"write a post": PROGRESS.TO_DO,
};



function showTasks() {
	for(const key in mainObject){
		console.log(`Task: ${key} - ${mainObject[key]}`)
	}
};



function addTask(key, value = 'To Do') {
	mainObject[key] = value;
};


function changeStatus(key, value) {
	if(key in mainObject){
		mainObject[key] = value
	}
	else{
		console.log(`The value ${key} is not exist`)
	}
}; 


function checkTaskExist(key) {
	if(key in mainObject){
		console.log(`The task is exist! Here is the status: ${mainObject[key]}`)
	}
	else{
		console.log(`The task with key: ${key} is not exist!`)
	}
};


function deleteTask(key) {
	if(key in mainObject){
		delete mainObject[key]
	}
	else{
		console.log(`The task: ${key} can't to delete! because the task isn't exist`)
	}
};



addTask("jake", PROGRESS.IN_PROGRESS)
changeStatus("create a new practice task", PROGRESS.DONE)
deleteTask('make a bed')
showTasks()
checkTaskExist('jake')