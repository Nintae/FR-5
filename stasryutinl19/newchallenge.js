const work = {
	list: {
		"go to sleep": "In Progress",
		"make a bed": "Done"
	}, update(name, status) {
		this.list[name] = status;
	}, add(name) {
		this.list[name] = this.list[name] + 1;
	}, delete(name) {
		delete this.list[name];
	}
};

let Show = console.log(work.list[name]);

function changeStatus(name, status) {
	work.update(name, status);
	Show;
};

function addTask(name) {
	work.add(name);
	Show;
};

function deleteTask(name) {
	work.delete(name);
	Show;
};

function showList() {
	let name = "make a bed";
	let name2 = "go to sleep";

	console.log(work.list);
	if (work.list[name || name2] != 'Done') {
		console.log("Nothing is Done");
	}
};

changeStatus("make a bed", "II");
addTask('have a walk');
// deleteTask('go to sleep'); 
showList(); 