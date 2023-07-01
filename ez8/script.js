const list = {
	"create a new practice task": "In Progress", 
	"make a bed": "To Do",
	"write a post": "To Do",
}

function changeStatus(name, value) {
	list[name] = value;
}

function addTasks(name, value = 'To Do') {
	list[name] = value;
}

function deleteTasks(name) {
	delete list[name];
}

function checkList() {
	for(const name in list) {
		console.log(`${name} : ${list[name]}`);
	}
}

function checkList() {
	let a = false;
	let b = false;
	let c = false;

	for(const key in list) {
		if(list[key] === 'To Do') {
			console.log(`${key} : ${list[key]}`);
			a = true;
		}
	}

	for(const key in list) {
		if(list[key] === 'In Progress') {
			console.log(`${key} : ${list[key]}`);
			b = true;
		}
	}

	for(const key in list) {
		if(list[key] === 'Done') {
			console.log(`${key} : ${list[key]}`);
			c = true;
		}
	}

	if(a == false) {
		console.log('Nothing is To Do');
	} else if(b == false) {
		console.log('Nothing is In Progress');
	} else if(c == false) {
		console.log('Nothing is Done');
	}
}

addTasks('play computer');
addTasks('read book');

changeStatus('read book', 'In Progress');
console.log(checkList());

console.log('Проверка на коммит и изменения');