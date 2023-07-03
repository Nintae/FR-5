const list = {
	history: {},
};
const addStatus = (name) => {
	const undefName = name === undefined || name === "";
	const taskOk = `Статус "${name}" добавлен.`;
	const outName = "Напишите статус для добавления.";
	const dubName = `Статус "${name}" уже существует.`;
	if (!undefName && !list[name]) {
		list[name.toLowerCase()] = {};
		console.log(taskOk);
	} else {
		console.log(list[name] ? dubName : outName);
	}
};

const addTaskV1 = (name) => {
	const undefName = name === undefined || name === "";
	const taskOk = `Задача "${name}" со статусом "to do" добавлена.`;
	const outName = "Напишите задачу для добавления.";
	const dubName = `Задача "${name}" уже существует.`;
	if (!undefName && !list.todo[name]) {
		list.todo[name] = new Date();
		console.log(taskOk);
	} else {
		console.log(list.todo[name] ? dubName : outName);
	}
};

const deleteTaskV1 = (status, name) => {
	const undefName = name === undefined || name === "";
	const undefStat = status === undefined || status === "";
	const statUndef = list[status] === undefined || list[status] === "";
	const delOk = `Задача "${name}" со статусом "${status}" удалена.`;
	const outName = "Укажите задачу со статусом для удаления.";
	const outTask = `Задача "${name}" со статусом "${!statUndef ? status : "???"}" не найдена. ${outName}`;
	if (!undefName && !undefStat && !statUndef && list[status][name]) {
		list.history[name] = list[status][name];
		delete list[status][name];
		console.log(delOk);
	} else {
		console.log(!undefName || !undefStat || !statUndef ? outTask : outName);
	}
};

const changeStatusV1 = (status, name, newStatus) => {
	const undefName = name === undefined && name === "";
	const undefStat = status === undefined && status === "";
	const undefNewStat = newStatus === undefined && newStatus === "";
	const statUndef = list[status] === undefined && list[newStatus] === undefined;
	const changeOk = `У задачи "${name}" новый статус "${newStatus}".`;
	const outName = "Укажите статус, задачу и новый статус для неё.";
	const outTask = `Задача "${name}" со статусом "${status}" не найдена.`;
	if (!undefName && !undefStat && !undefNewStat && !statUndef) {
		list[newStatus][name] = list[status][name];
		delete list[status][name];
		console.log(changeOk);
	} else {
		console.log(!undefName || !undefStat || !statUndef ? outTask : outName);
	}
};

const showListV1 = (status) => {
	const statusOk = status;
	const statUnd = list[status] === undefined || list[status] === "";
	const statMess = `Статус "${status}" не найден.`;
	const statMes1 = "Напишите существующее название статуса.";
	const statMes2 = "Предварительно проверяйте правильнось написания статуса.";
	let doDone;
	console.log(!statUnd ? `${status.toUpperCase()}:` : !statUnd ? statMess : statMes1);
	for (const name in list[status]) {
		if (name) {
			console.log(`    "${name}"`);
			doDone = statusOk;
		}
	}
	if (doDone !== statusOk) {
		console.log(statUnd ? (statMess + `\n` + statMes2) : "    -");

	}
};

addStatus("todo")
addStatus("inprogress")
addStatus("done")
addStatus("done")
addTaskV1("пойти гулять");
addTaskV1("сделать домашку");
addTaskV1("прочесть книгу");
addTaskV1("приготовить ужин");
addTaskV1("hi");
addTaskV1("hi");
addTaskV1("скосить траву");
deleteTaskV1("to do", "hi gh");
deleteTaskV1("todo", "hi");
deleteTaskV1("todo", "скосить траву");
changeStatusV1("todo", "сделать домашку", "done");
changeStatusV1("todo", "приготовить ужин", "done")
changeStatusV1("todo", "пойти гулять", "done")
changeStatusV1("todo", "прочесть книгу", "inprogress");
showListV1("todo");
showListV1("inprogress");
showListV1("done");