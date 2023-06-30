const list = {
		"create a new practice task": "In Progress",
		"make a bed": "In progress",
		"write a post": "done",
};

function addTask(name) {
	const undefName = name === undefined
	const emptyName = name === "";
	const TODO = "to do";
	const taskOk = `Задача "${name}" со статусом "to do" добавлена.`
	const outName = "Напишите задачу для добавления."
	const dubName = "Такая задача уже существует."
	if (!emptyName && !undefName && !list[name]) {
	list[name.toLowerCase()] = TODO;
	console.log(taskOk);
	} else {
		console.log(list[name] ? dubName : outName);
	}
}

function deleteTask(name) {
	const undefName = name === undefined
	const emptyName = name === "";
	const outTaskUndef = list[name] === undefined;
	const delOk = `Задача "${name}" удалена.`;
	const outName = "Укажите задачу для удаления.";
	const outTask = `Задача "${name}" не найдена.`;
	if (!emptyName && !undefName && !outTaskUndef) {
		delete list[name];
		console.log(delOk);
	} else {
		console.log(!emptyName && !undefName ? outTask : outName);
	}
}

function changeStatus(name, status) {
	const undefName = name === undefined;
	const emptyName = name === "";
	const undefStat = status === undefined;
	const emptyStat = status === "";
	const outTaskUndef = list[name] === undefined;
	const taskOk = `У задачи "${name}" новый статус - "${status}"`;
	const outName = "Укажите задачу co статусом для его смены.";
	const outStat = `Укажите новый статус для ${name}.`;
	const outTask = `Задача "${name}" не найдена.`;
	const TODO = "to do";
	const DONE = "done";
	const INPRo = "in progress";
	const valStat = "Для задач допустимы статусы - to do, in progress и done";
	if (!emptyName && !undefName && !outTaskUndef && !undefStat) {
		const statOk = status.toLowerCase();
		switch (status.toLowerCase()) {
			case TODO:
				list[name] = statOk;
				console.log(taskOk);
				break
			case INPRo:
				list[name] = statOk;
				console.log(taskOk);
				break
			case DONE:
				list[name] = statOk;
				console.log(taskOk);
				break
			default:
				console.log(valStat);
				break
		}
		return;
	} if (!emptyName && !undefName && (emptyStat || undefStat)) {
		console.log(outStat);
	} else {
		console.log(!emptyName && !undefName ? outTask : outName);
	}
}

function showList() {
	const TODO = "to do";
	const INPRo = "in progress";
	const DONE = "done";
	let doDone;
	console.log(`${TODO.toUpperCase()}:`);
	for (const name in list) {
		if (list[name].toLowerCase() === TODO) {
			console.log(`    "${name}"`)
			doDone = TODO;
		}
	}
		if (doDone !== TODO) {
			console.log("    -");
	}
	console.log(`${INPRo.toUpperCase()}:`);
	for (const name in list) {
		if (list[name].toLowerCase() === INPRo) {
			console.log(`    "${name}"`)
			doDone = INPRo;
		}
	}
		if (doDone !== INPRo) {
			console.log("    -");
	}
	console.log(`${DONE.toUpperCase()}:`);
	for (const name in list) {
		if (list[name].toLowerCase() === DONE) {
			console.log(`    "${name}"`)
			doDone = DONE;
		}
	}
		if (doDone !== DONE) {
			console.log("    -");
	}
}
addTask('shop');
addTask('shop');
addTask();
addTask('haVE a waLk');
addTask('shopping in');
deleteTask()
deleteTask('shoppin');
deleteTask('shopping in');
changeStatus("make a bed", "done")
changeStatus("write a post", "in progress")
changeStatus("create a new practice task", "done")
changeStatus("have a walk", "to do")
changeStatus("write", "in progress")
changeStatus("write a article")
changeStatus()
console.log(list)
showList();