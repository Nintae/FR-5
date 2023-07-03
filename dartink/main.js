const TO_DO = "To Do";
const IN_PROGRESS = "In Progress";
const DONE = "Done"
const list = {
    Tasks: {
    "create a new practice task": "In Progress", 
    "make a bed": "Done",
    "write a post": "To Do"},
    changeStatus(nameTask, status) {
        this.Tasks[nameTask] = status;
    },
    addTask(nameTask) {
        this.Tasks[nameTask] = TO_DO;
    },
    deleteTask(nameTask) {
        delete this.Tasks[nameTask];
    },
    showList() {
        this.sortingByStatus(TO_DO);
        this.sortingByStatus(IN_PROGRESS);
        this.sortingByStatus(DONE);
    },
    sortingByStatus(status) {
        let count = 0;
        console.log(`${status}:`);
        for (const name in this.Tasks) {
            if (this.Tasks[name] === status) {
                console.log(name);
                count++;
            }};
            if (count === 0) {
                console.log("-");
            }
        console.log("\n");
        }
    }
list.changeStatus("write a post", "Done");
list.addTask('have a walk'); 
list.deleteTask('make a bed');
list.changeStatus("have a walk", "In Progress");
list.addTask('learn English'); 
list.changeStatus("create a new practice task", "Done");
list.showList();
