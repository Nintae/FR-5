const DONE = 'Done';
const INPROGRESS = 'In Progress';
const TODO = 'To Do';

const toDoList = {
    list: {    
    'Learn JS': INPROGRESS,
    'Make a cake': TODO,
    'Pay respects': DONE,
    },
    changeStatus(taskName, status){
        this.list[taskName] = status;
    },
    addTask(taskName){
        this.list[taskName] = TODO;
    },
    deleteTask(taskName){
        delete this.list.taskName;
    },
    showList(){
        let toDoStr = TODO + ':\n';
        let inProgStr = INPROGRESS + ':\n';
        let doneStr = DONE + ':\n';
        for (key in this.list){
            if (this.list[key] == TODO){
                toDoStr +=` "${key}"\n`
            }
            else if (this.list[key] == INPROGRESS){
                inProgStr +=` "${key}"\n`
            }
            else if (this.list[key] == DONE){
                doneStr +=` "${key}"\n`
            }
        }
        console.log(toDoStr + inProgStr + doneStr)
    },
}

toDoList.addTask('Write some code')
toDoList.addTask('Get some sleep')
toDoList.deleteTask('Get some sleep')
toDoList.changeStatus('Get some sleep', INPROGRESS)
toDoList.changeStatus('Write some code', DONE)
toDoList.showList();