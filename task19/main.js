const todo = "To Do";
const inprogress = "In Progress";
const done = "Done";
const nid = "Nothing is Done"

function changeStatus(key, status) {
	if (key in this.list) {
		this.list[key] = status;
		console.log(`задача ${key} успешно обновлена на статус ${status}!`);
	} else {
		console.log(`Задачи ${key} не существует!`)
	}
};

function addTask(key) {
	if (typeof key !== "string" || key === "") {
		console.log("Ввод данной задачи не возможен!");
	} else if (this.list[key] === undefined) {
		this.list[key] = todo
		console.log(`задача ${key}  добавлена в список в статсе ${nid}! `)

	}
};

function deleteTask(key) {
	if (key in this.list) {
		delete this.list[key];
		console.log(`Задача ${key} успешно удалена`);
	} else {
		console.log(`Задачи ${key} нет в списке ваших дел!`)
	}
};

function showList() {
	console.log(`${todo}: `);
	for (key in this.list) {
		if (this.list[key] === todo) {
			console.log(`${key}`);
		}
	}
	console.log(`${inprogress}: `);
	for (key in this.list) {
		if (this.list[key] === inprogress) {
			console.log(`${key}`);
		}
	}
	console.log(`${done}: `);
	for (key in this.list) {
		if (this.list[key] === done) {
			console.log(`${key}`);
		}
	}
	console.log(`${nid}: `);
	for (key in this.list) {
		if (this.list[key] === nid) {
			console.log(`${nid}`);
		}
	}

};

const ToDo = {
	list: {
		"create a new practice task": "In Progress",
		"make a bed": "Done",
		"write a post": "To Do"
	},
	showList,
	deleteTask,
	addTask,
	changeStatus,
}

ToDo.changeStatus("write a post", "Done") // меняет статус задачи
ToDo.addTask("wash the dog") // добавляет новую задачу
ToDo.addTask('have a walk'); // добавляет новую задачу
ToDo.deleteTask('have a walk'); // удаляет задачу
ToDo.showList(); // показывает список всех задач