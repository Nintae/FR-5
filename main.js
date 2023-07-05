let tasks = Array.of('Выполнить задачу в теме #24 "Массивы".');
let showTask = () => {
	for (const task of tasks) {
		console.log(task);
	}
};

function addTask (name, method, position){
	if (method === 'push') {
		tasks.push(name);
		console.log(`В конец массива методом ${method}() добавлена запись: "${name}"`);
		return;
	}
	if (method === 'unshift') {
		tasks.unshift(name);
		console.log(`На первое место в массиве методом ${method}() добавлена запись: "${name}"`);
		return;
	}
	if (method === 'splice' && position >= 1) {
		tasks.splice(position - 1, 0, name);
		console.log(`Методом ${method}() на ${position} место в массив добавлена запись: ${name}`);
	} else {
		console.log('Введите имя задачи и метод добавления.');
	}
}

function deleteTask (name, method){
	if (method === 'pop') {
		tasks.pop(name);
		console.log(`Методом ${method}() c последнего места в массиве удалена запись:`,name);
		return;
	}
	if (method === 'shift') {
		tasks.shift(name);
		console.log(`Методом ${method}() c первого места в массиве удалена запись:`,name);
		return;
	}
	if (method === 'splice') {	{
		let position = tasks.indexOf(name);
		let demo = tasks.splice(position, 1);
		console.log(`Найдена методом indexOf() на ${position + 1} позиции и удалена методом ${method}() запись:`);
		console.log(demo);
	}
	} else {
		console.log("Введите имя задачи и метод удаления.");
	}
}

let showTasks = () => {
	let checkTaskL = tasks.length > 1 && tasks.length  < 5 ? 'а:' : tasks.length === 1 ? ':' : 'ов:';
	console.log(`В списке задач ${tasks.length < 4 ? 'осталось ' + tasks.length : tasks.length} пункт${checkTaskL}`);
	tasks.forEach((item, index) => {console.log(index + 1, item);});
};

showTask();
addTask();
addTask('Посмотреть сериал.', 'unshift');
addTask('Скосить траву.', 'push');
addTask('Создать массив, в котором будут храниться задачи.', 'splice',2);
addTask('Использовать методы массива чтобы добавлять и удалять задачи.', 'splice', 3);
addTask('Используйте методы массива чтобы вывести все задачи.', 'splice',4);
showTasks();
deleteTask();
deleteTask('Скосить траву.', "pop");
deleteTask('Посмотреть сериал.', "shift");
showTasks();
deleteTask('Выполнить задачу в теме #24 "Массивы".', "splice");
showTasks();