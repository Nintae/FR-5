const IN_PROGRESS = "In Progress";
const DONE = "Done";
const TO_DO = "To Do";

const toDO_List = {
	"go to sleep": IN_PROGRESS,
	"make a bed": DONE
};

function changeStatus(name, status) {
	if (typeof status !== 'string') {
		return console.log(`Статус ${status} не является строкой`);
	} if (name in toDO_List) {
		toDO_List[name] = status;
	} if (name in toDO_List == false)
		console.log(`Свойство ${name} не найдено`);
};

function addTask(name) {
	if (name in toDO_List) {
		console.log(`Свойство ${name} уже есть`);
	} if (name in toDO_List !== true)
		toDO_List[name] = TO_DO;
};

function deleteTask(name) {
	if (name in toDO_List) {
		return delete toDO_List[name];
	} if (name in toDO_List == false)
		console.log(`Свойство ${name} не найдено`);
};

function showList() {
	console.log(toDO_List);
	if (toDO_List[name || name2] != 'Done') {
		console.log("Nothing is Done");
	}
};

// deleteTask('make a beds'); 
// addTask('make a bed');
changeStatus("make a bed", TO_DO);
showList();

1