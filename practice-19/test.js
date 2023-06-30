const list = {
	"create new programm": "In Progress",
	"go to bed": "Done",
	"write a new post": "To Do",
};
const STATUS_ONE = "In Progress";
const STATUS_TWO = "Done";
const STATUS_THREE = "To Do";

function checkStatus(name) {
	if (name in list) {
		return true;
	} else return false;
}

function changeStatus(name, status) {
	if (checkStatus(name)) {
		list[name] = status;
	} else console.error("Такой задачи нет в списке дел");
}

function addTask(name) {
	if (checkStatus(name) === false) {
		list[name] = STATUS_ONE;
	} else console.error("Такая задача уже есть в списке дел");
}

function deleteTask(name) {
	if (checkStatus(name)) {
		delete list[name];
	} else console.error("Удалению не подлежит, такой задачи нет в списке дел");
}

function CheckCONST(CONST, NAME_CONST) {
	for (const name in list) {
		if (list[name] === CONST) {
			NAME_CONST = NAME_CONST + "\n" + '"' + name + '"';
		}
	}
	return NAME_CONST = NAME_CONST
}

function showList() {
	let statusOneCount = "";
	let statusTwoCount = "";
	let statusThreeCount = "";
	let one = CheckCONST(STATUS_ONE, statusOneCount);
	let two = CheckCONST(STATUS_TWO, statusTwoCount);
	let three = CheckCONST(STATUS_THREE, statusThreeCount);

	if (one === "") {
		one = "\n-";
	}
	if (two === "") {
		two = "\n-";
	}
	if (three === "") {
		three = "\n-";
	}
	console.log(`${STATUS_ONE}: ${one}
    ${STATUS_TWO}: ${two}
    ${STATUS_THREE}: ${three}`);
}

console.log(list);
changeStatus("go to bed", STATUS_THREE);
addTask("make new product");
deleteTask("write a new post");
console.log(list);
showList();
