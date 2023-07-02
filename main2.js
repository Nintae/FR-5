const list = {history: {}};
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
addStatus("todo")
addStatus("in progress")
addStatus("done")
addStatus("done")
console.log(list)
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
addTaskV1("hi gh")
addTaskV1("hi")
addTaskV1("hi")
console.log(list)
const deleteTaskV1 = (status,name) => {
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
		console.log(!undefName || !undefStat || !statUndef? outTask : outName);
	}
};
deleteTaskV1("to do","hi gh");
deleteTaskV1("todo","hi");

const changeStatusV1 = (status,name,newStatus) => {
	const undefName = name === undefined || name === "";
	const undefStat = status === undefined || status === "";
	const undefNewStat = newStatus === undefined || newStatus === "";
	const statUndef = list[status] === undefined || list[newStatus] === undefined;
	const changeOk = `У задачи "${name}" новый статус "${newStatus}".`;
	const outName = "Укажите статус, задачу и новый статус для неё.";
	const outTask = `Задача "${name}" со статусом "${status}" не найдена.`;
	if (!undefName && !undefStat && !undefNewStat) {
		list[newStatus][name] = list[status][name];
		delete list[status][name];
		console.log(changeOk);
	} else {
		console.log(!undefName || !undefStat || !statUndef? outTask : outName);
	}
};
changeStatusV1("todo","hi gh", "done");
console.log(list)

// TODO написать showList
// function showList() {
// 		for (let name in list.todo) {
// 			console.log(name, "-", list.todo[name]);
// 		}
// }
// showList();