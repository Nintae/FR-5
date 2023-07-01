const INPROGRESS = "In Progress";
const DONE = "Done";
const TODO = "To Do";
const toDoList = {
    list: {
        "проснуться": DONE, 
        "улыбнуться": DONE,
        "позавтракать": DONE,
        "поstradaть": INPROGRESS,
        "погреться на солнышке": TODO,
        "выпить джус": INPROGRESS,
	    "встретить гостей": TODO, 
	    "убраться": TODO,
    }, 
    changeStatus (task, status) {
        this.list[task] = status;
    },
    addTask(task) {
        this.list[task] = TODO;
    },
    deleteTask(task) {
        delete this.list[task];
    },

    showList() {
        let list = ''; // ?
        let inProgress = '';
        let done = '';
        let toDo = '';

        for (key in this.list) {
            if (this.list[key] === INPROGRESS) {
                inProgress += `\t "${key}" \n`;
           } else if (this.list[key] === DONE) {
                done += `\t "${key}" \n`;
            } else if (this.list[key] === TODO) {
                toDo += `\t "${key}" \n`;
            }
           }
        if (inProgress === '') {
            inProgress = '\t-\n';
        } else if (done === '') {
            done = '\t-\n'
        } else if (toDo === '') {
            toDo = '\t-\n';
        } return list = ` To do: \n${toDo} In Progress: \n${inProgress} Done: \n${done}`;
    }
}
toDoList.addTask('помыть полы');
toDoList.deleteTask("убраться");
toDoList.changeStatus("погреться на солнышке", DONE);
toDoList.changeStatus("встретить гостей", DONE);
console.log(toDoList.showList());


