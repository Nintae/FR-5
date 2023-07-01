const list = {
	"create new programm": "In Progress",
	"go to bed": "Done",
	"write a new post": "To Do",
};
const STATUS_ONE = "In Progress";
const STATUS_TWO = "Done";
const STATUS_THREE = "To Do";

let checkStatus = (name) => name in list ? true : false

let changeStatus = (name, status) => checkStatus(name) ? list[name] = status : console.error("Такой задачи нет в списке дел");

let addTask = (name) => checkStatus(name) === false ? list[name] = STATUS_ONE : console.error("Такая задача уже есть в списке дел");

let deleteTask = (name) => checkStatus(name) ? delete list[name] : console.error("Удалению не подлежит, такой задачи нет в списке дел");

let CheckCONST = (CONST, NAME_CONST) => {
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
addTask("Learn English")
changeStatus("Learn English", STATUS_TWO)
showList();