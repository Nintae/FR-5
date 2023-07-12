const statusObject = {
	IN_PROGRESS: "In Progress",
	DONE: "Done",
	TO_DO: "To Do",
};

const messageObject = {
	TASKWASCREATED: "Такая задача уже есть",
	TASKNOTFOUND: "Задача не найдена",
	THISSTATUSNOTSTRING: "Статус не является строкой",
	THISPRIORITYNOTSTRING: "Приоритет не является строкой",
	THISTASKDELETE: "Задача была удалена",
};

const priorityObject = {
	HIGH: "high",
	LOW: "low",
};

const toDO_List = [
	{ name: "go to sleep", status: statusObject.IN_PROGRESS, priority: priorityObject.LOW },
	{ name: "make a bed", status: statusObject.DONE, priority: priorityObject.HIGH }
];

function find(name) {
	let isNameIncluded = toDO_List.find(user => user.name === name);
	return isNameIncluded;
};

function findIndex(name) {
	const isNameIncluded = toDO_List.findIndex(user => user.name === name);
	return isNameIncluded;
}

const addTask = (name, status = statusObject.TO_DO, priority = priorityObject.LOW) => {
	if (find(name)) {
		console.log(messageObject.TASKWASCREATED);
	} else {
		toDO_List.push({ name, status, priority });
	}
};

const changeStatus = (name, status, priority) => {
	if (typeof status !== 'string') {
		console.log(messageObject.THISSTATUSNOTSTRING);
		return;
	} else if (typeof priority !== 'string') {
		console.log(messageObject.THISPRIORITYNOTSTRING);
		return;
	}
	if (find(name)) {
		toDO_List[findIndex(name)].status = status;
		toDO_List[findIndex(name)].priority = priority;
	} else {
		console.log(messageObject.TASKNOTFOUND);
	}
};

const deleteTask = (name) => {
	if (find(name)) {
		toDO_List.splice(findIndex(name));
		console.log(messageObject.THISTASKDELETE);
	} else if (findIndex(name) !== true)
		console.log(messageObject.TASKNOTFOUND);
};

const showList = () => {
	for (const task of toDO_List) {
		console.log(task);
	}
};

deleteTask('make a bed');
// addTask('make a beds');
// changeStatus("make a bed", "To Do", 'low'); 
showList();