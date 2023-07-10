const STATUSES = {
	TO_DO: 'To Do',
	DONE: 'Done',
	IN_PROGRESS: 'In progress',
}
const PRIORITY = {
	LOW: 'low',
	HIGH: 'high',
	MIDLE: 'midle',
}
const toDolist = [
	{
		task: 'Пожарить блинчики',
		status: STATUSES.IN_PROGRESS,
		priority: PRIORITY.HIGH,
	},
	{ task: 'Побегать', status: STATUSES.DONE, priority: PRIORITY.LOW },
	{
		task: 'Сделать To Do List',
		status: STATUSES.IN_PROGRESS,
		priority: PRIORITY.HIGH,
	},
	{
		task: 'Сходить в магазин',
		status: STATUSES.IN_PROGRESS,
		priority: PRIORITY.MIDLE,
	},
]
function addTask(newTask, newStatus, newPriority) {
	toDolist.push({ task: newTask, status: newStatus, priority: newPriority })
}
function showTask() {
	toDolist.forEach(element => {
		console.log(element)
	})
}
function deleteTask(removeTask) {
	const lookingForTask = toDolist.findIndex(
		element => element.task === removeTask
	)
	toDolist.splice(lookingForTask, 1)
}
function changeStatus(task, newStatus) {
	const changeNewStatus = toDolist.find(element => element.task === task)
	changeNewStatus.status = newStatus
}

addTask('Закрыть окно', STATUSES.TO_DO, PRIORITY.HIGH)
deleteTask('Пожарить блинчики')
changeStatus('Побегать', STATUSES.IN_PROGRESS)
showTask()
