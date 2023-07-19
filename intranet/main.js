const STATUSES = {
	TO_DO: 'To Do',
	IN_PROGRESS: 'In Progress',
	DONE: 'Done',
}

const PRIORITIES = {
	HIGH: 'high',
	MEDIUM: 'medium',
	LOW: 'low',
}

let toDoList = [
	{
		task: 'create a video',
		status: STATUSES.TO_DO,
		priority: PRIORITIES.MEDIUM,
	},
	{
		task: 'learn js array',
		status: STATUSES.IN_PROGRESS,
		priority: PRIORITIES.HIGH,
	},
	{ task: 'take a rest', status: STATUSES.TO_DO, priority: PRIORITIES.LOW },
]

//Messages
const MESSAGES = {
	ADD_ALREADY_EXIST_TASK_MESSAGE: `Task isn't changed! Because same task, already exist!`,
	CHANGE_NOT_EXIST_TASK_MESSAGE: `Task isn't changed! Because it's is not exist`,
	DELETE_NOT_EXIST_TASK_MESSAGE: `Cannot delete task, Because it's is not exist`,
}
//

//callbacks
function getTaskIndex(index) {
	return toDoList.findIndex(element => element.task === index)
}

function getElement(aimTask) {
	return toDoList.find(element => element.task === aimTask)
}

function filterByStatus(aimStatus, toDoList) {
	return toDoList.filter(element => element.status === aimStatus)
}

function showFilteredList(array) {
	if (array.length === 0) {
		console.log(`\t-`)
	} else {
		for (const taskList of array) {
			console.log(`\t${taskList.task}: ${taskList.priority}`)
		}
	}
}
//

function addTask(
	newTask,
	newStatus = STATUSES.TO_DO,
	newPriority = PRIORITIES.LOW
) {
	const elementIndexCase = getTaskIndex(newTask)
	if (elementIndexCase === -1) {
		toDoList.push({ task: newTask, status: newStatus, priority: newPriority })
	} else {
		return console.log(MESSAGES.ADD_ALREADY_EXIST_TASK_MESSAGE)
	}
}

function changeStatus(aimTask, newStatus) {
	const elementCase = getElement(aimTask)
	if (elementCase) {
		elementCase.status = newStatus
	} else {
		console.log(MESSAGES.CHANGE_NOT_EXIST_TASK_MESSAGE)
	}
}

function deleteTask(aimTask) {
	const elementIndexCase = getTaskIndex(aimTask)
	if (elementIndexCase === -1) {
		console.log(MESSAGES.DELETE_NOT_EXIST_TASK_MESSAGE)
	} else {
		toDoList.splice(elementIndexCase, 1)
	}
}

function listOfCases(array) {
	const toDoListCase = filterByStatus(STATUSES.TO_DO, array)
	const inProgressListCase = filterByStatus(STATUSES.IN_PROGRESS, array)
	const doneListCase = filterByStatus(STATUSES.DONE, array)

	console.log(`${STATUSES.TO_DO}:`)
	showFilteredList(toDoListCase)

	console.log(`${STATUSES.IN_PROGRESS}:`)
	showFilteredList(inProgressListCase)

	console.log(`${STATUSES.DONE}:`)
	showFilteredList(doneListCase)
}

function showList(array) {
	listOfCases(array)
}

showList(toDoList)
