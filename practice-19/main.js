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

// function showList() {
// 	for (const name in list) {
// 		console.log(`"${name}": ${list[name]}`);
// 	}
// }

function showList() {
    let statusOneCount = '';
    let statusTwoCount = '';
    let statusThreeCount = '';
	for (const name in list) {
		if (list[name] === STATUS_ONE) {
            statusOneCount = statusOneCount + "\n" + '"' + name + '"';
		} else if (list[name] === STATUS_TWO) {
			statusTwoCount = statusTwoCount + "\n" + '"' + name + '"';
		} else if (list[name] === STATUS_THREE) {
			statusThreeCount = statusThreeCount + "\n" + '"' + name + '"';
		}
	}
    if (statusOneCount === '') {
        statusOneCount = '\n-'
    }
    if (statusTwoCount === '') {
        statusTwoCount = '\n-'
    }
    if (statusThreeCount === '') {
        statusThreeCount = '\n-'
    }
    console.log(`${STATUS_ONE}: ${statusOneCount}
    ${STATUS_TWO}: ${statusTwoCount}
    ${STATUS_THREE}: ${statusThreeCount}`)
}

// To do:
// 	"create a new practice task"
// 	"make a bed"
// In Progress:
// 	"write a post"
// Done:
// 	-

console.log(list);
changeStatus("go to bed", STATUS_THREE);
addTask("make new product");
deleteTask("write a new post");
console.log(list);
showList();

// console.log(checkStatus("create new programm"))
