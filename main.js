const list = {
	"create a new practice task": "In Progress",
	"make a bed": "In progress",
	"write a post": "done",
};

const addTask = (name) => {
	const undefName = name === undefined;
	const emptyName = name === "";
	const TODO = "to do";
	const taskOk = `Задача "${name}" со статусом "to do" добавлена.`;
	const outName = "Напишите задачу для добавления.";
	const dubName = `Задача "${name}" уже существует.`;
	if (!emptyName && !undefName && !list[name]) {
		list[name.toLowerCase()] = TODO;
		console.log(taskOk);
	} else {
		console.log(list[name] ? dubName : outName);
	}
};

const deleteTask = (name) => {
	const undefName = name === undefined;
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

const changeStatus = (name, status) => {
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
	const INPR = "in progress";
	const valStat = "Допустимы статусы - to do, in progress и done";
	if (!emptyName && !undefName && !outTaskUndef && !undefStat) {
		const statOk = status.toLowerCase();
		switch (status.toLowerCase()) {
			case TODO:
				list[name] = statOk;
				console.log(taskOk);
				break;
			case INPR:
				list[name] = statOk;
				console.log(taskOk);
				break;
			case DONE:
				list[name] = statOk;
				console.log(taskOk);
				break;
			default:
				console.log(valStat);
				break;
		}
		return;
	} if (!emptyName && !undefName && (emptyStat || undefStat)) {
		console.log(outStat);
	} else {
		console.log(!emptyName && !undefName ? outTask : outName);
	}
}

const showList = () => {
	const TODO = "to do";
	const INPR = "in progress";
	const DONE = "done";
	let doDone;
	console.log(`${TODO.toUpperCase()}:`);
	for (const name in list) {
		if (list[name].toLowerCase() === TODO) {
			console.log(`    "${name}"`);
			doDone = TODO;
		}
	}
	if (doDone !== TODO) {
		console.log("    -");
	}
	console.log(`${INPR.toUpperCase()}:`);
	for (const name in list) {
		if (list[name].toLowerCase() === INPR) {
			console.log(`    "${name}"`);
			doDone = INPR;
		}
	}
	if (doDone !== INPR) {
		console.log("    -");
	}
	console.log(`${DONE.toUpperCase()}:`);
	for (const name in list) {
		if (list[name].toLowerCase() === DONE) {
			console.log(`    "${name}"`);
			doDone = DONE;
		}
	}
	if (doDone !== DONE) {
		console.log("    -");
	}
}

addTask();
addTask('shop');
addTask('shop');
addTask('haVE a waLk');
addTask('shopping in');
deleteTask()
deleteTask('shoppin');
deleteTask('shopping in');
changeStatus();
changeStatus("make a bed", "done");
changeStatus("write a post", "in progress");
changeStatus("create a new practice task", "done");
changeStatus("have a walk", "to do");
changeStatus("write", "in progress");
changeStatus("write a article");
changeStatus("write a article", "in progress");
changeStatus("create a new practice task", "to do");
changeStatus("make a bed", "in progress");
showList();
console.log(list);