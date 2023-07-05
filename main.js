let tasks = Array.of('Выполнить задачу в теме #24 "Массивы".');
let showTask = () => {
	for (const task of tasks) {
		console.log(task);
	}
};

let addTask = (name, method) => {
	if (method === 'push') {
		tasks.push(name);
		console.log(`В конец массива методом ${method}() добавлена запись: "${name}"`);
		return;
	}
	if (method === 'unshift') {
		tasks.unshift(name);
		console.log(`На первое место в массиве методом ${method}() добавлена запись: "${name}"`);
	} else {
		console.log('Введите имя задачи и метод добавления.');
	}
};

let addTaskWithPos = (name, position) => {
	if (name && position >= 1) {
		tasks.splice(position - 1, 0, name);
		console.log(`Методом splice() в массив на ${position} место добавлена запись: "${name}"`);
	} else {
		console.log('Введите имя задачи и позицию начиная с 1 для добавления в массив.');
	}
}

let deleteTask = (name, method, position) => {
	if (method === 'pop') {
		let deletedTask = tasks.pop(name);
		console.log(`Методом ${method}() c последнего места в массиве удалена запись:`);
		console.log(deletedTask);
		return;
	}
	if (method === 'shift') {
		let deletedTask = tasks.shift(name);
		console.log(`Методом ${method}() c первого места в массиве удалена запись:`);
		console.log(deletedTask);
		return;
	}
	if (method === 'splice' && position >= 1) {	{
		let deletedTask = tasks.splice(position - 1, 1);
		console.log(`Методом ${method}() c ${position} места в массиве удалена запись:`);
		console.log(deletedTask);
	}
	} else {
		console.log("Введите имя задачи и метод удаления.");
	}
};

let showTasks = () => {
	console.log(`В задаче ${tasks.length} пункт${tasks.length > 1 ? 'а :' : ' :'}`);
	tasks.forEach((item, index) => {console.log(index + 1, item);});
};

showTask();
addTask();
addTask('Посмотреть сериал.', 'unshift');
addTask('Скосить траву.', 'push');
addTaskWithPos();
addTaskWithPos('Создать массив, в котором будут храниться задачи.', 2);
addTaskWithPos('Использовать методы массива чтобы добавлять и удалять задачи.', 3);
addTaskWithPos('Используйте методы массива чтобы вывести все задачи.', 4);
deleteTask();
deleteTask('Скосить траву.', "shift");
deleteTask('Посмотреть сериал.', "pop");
deleteTask('Выполнить задачу в теме #24 "Массивы".', "splice", 4);
showTasks();