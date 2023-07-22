const STATUSES = {
	TO_DO: 'To Do',
	IN_PROGRESS: 'In Progress',
	DONE: 'Done',
}

const MESSAGES = {
	AIM_TASK_ALREADY_EXIST: `Task with the same name, is already exist!`,
	CANNOT_DELETE_NOT_EXIST_TASK: `Cannot delete task, because task is not exist in list`,
	CANNOT_CHANGE_STATUS_NOT_EXIST_TASK: `Cannot change status of task, because task is not exist!`,
}

const PRIORITIES = {
	HIGH: 'high',
	MEDIUM: 'medium',
	LOW: 'low',
}

function getTaskDetails(aimTask) {
	const index = toDoList.findIndex(element => element.task === aimTask)
	const taskValue = toDoList.find(element => element.task === aimTask)
	return { index, taskValue }
}

let toDoList = [
	{
		task: 'read about Timer and Interval',
		status: STATUSES.DONE,
		priority: PRIORITIES.LOW,
	},
	{
		task: 'practice coding',
		status: STATUSES.IN_PROGRESS,
		priority: PRIORITIES.HIGH,
	},
	{ task: 'take a rest', status: STATUSES.TO_DO, priority: PRIORITIES.MEDIUM },
]

function addTask(
	newTask,
	newStatus = STATUSES.TO_DO,
	newPriority = PRIORITIES.LOW
) {
	let taskIndexCase = getTaskDetails(newTask)
	if (taskIndexCase.index === -1) {
		toDoList.push({ task: newTask, status: newStatus, priority: newPriority })
	} else {
		console.log(MESSAGES.AIM_TASK_ALREADY_EXIST)
	}
}

function deleteTask(aimTask) {
	let taskIndexCase = getTaskDetails(aimTask)
	if (taskIndexCase !== -1) {
		toDoList.splice(taskIndexCase.index, 1)
	} else {
		console.log(MESSAGES.CANNOT_DELETE_NOT_EXIST_TASK)
	}
}

function changeStatus(aimTask, newStatus) {
	let taskValueCase = getTaskDetails(aimTask)
	if (taskValueCase) {
		taskValueCase.taskValue.status = newStatus
	} else {
		console.log(MESSAGES.CANNOT_CHANGE_STATUS_NOT_EXIST_TASK)
	}
}

function filterByStatus(aimStatus, array) {
	return array.filter(element => element.status === aimStatus)
}

function showFilteredList(array) {
	if (array.length === 0) {
		console.log(`\t-`)
	} else {
		for (const tasks of array) {
			console.log(`\t${tasks.task}: ${tasks.priority}`)
		}
	}
}

function showList(array) {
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

changeStatus('take a rest', STATUSES.DONE)
showList(toDoList)
