const statusObject = {
	IN_PROGRESS: "In Progress",
	DONE: "Done",
	TO_DO: "To Do",
};

const messageObject = {
	taskWasCreated: "Такая задача уже есть",
	taskNotFound: "Задача не найдена",
	thisIsNotString: "Статус или приоритет не является строкой",
	thisTaskDelete: "Задача была удалена",
};

const priorityObject = {
	HIGH: "high",
	LOW: "low",
};

const toDO_List = [
	{ name: "go to sleep", status: statusObject.IN_PROGRESS, priority: priorityObject.LOW },
	{ name: "make a bed", status: statusObject.DONE, priority: priorityObject.HIGH }
];

const addTask = (name, status = statusObject.TO_DO, priority = priorityObject.LOW) => {
	let isNameIncluded = toDO_List.find(user => user.name === name);
	if (isNameIncluded) {
		return console.log(messageObject.taskWasCreated);
	} else {
		toDO_List.push({ name, status, priority });
	}
};

const changeStatus = (name, status, priority) => {
	if (typeof status && typeof priority !== 'string') {
		return console.log(messageObject.thisIsNotString);
	}
	let checkTask = toDO_List.find(user => user.name === name);
	if (checkTask) {
		const isNameIncluded = toDO_List.findIndex(user => user.name === name);
		toDO_List[isNameIncluded].status = status;
		toDO_List[isNameIncluded].priority = priority;
	} else {
		console.log(messageObject.taskNotFound);
	}
};

const deleteTask = (name) => {
	let isNameIncluded = toDO_List.find(user => user.name === name);
	if (isNameIncluded) {
		const indexForDelete = toDO_List.findIndex(user => user.name === name);
		delete toDO_List[indexForDelete];
		return console.log(messageObject.thisTaskDelete);
	} if (isNameIncluded !== true)
		console.log(messageObject.taskNotFound);
};

const showList = () => {
	for (const task of toDO_List) {
		console.log(task);
	}
};

// deleteTask('make a bed'); 
// addTask('make a beds');
// changeStatus("make a bed", "In Progress", "low"); 
showList();