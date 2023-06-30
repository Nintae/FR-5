const toDo = {
    list: {
        "create a new practice task": "In Progress",
        "make a bed": "Done",
        "write a post": "To do",
    },
    changeStatus(taskName, taskStatus) {
        this.list[taskName] = taskStatus
    },
    addTask(taskName, taskStatus = 'To do') {
        this.list[taskName] = taskStatus
    },
    deleteTask(taskName) {
        delete this.list[taskName]
    },
    showList() {
        const tasks = this.list

        function logTasksByStatus(status) {
            console.log(`${status}:`)
            let statusCount = 0
            for (let key in tasks) {
                if (tasks[key] === status) {
                    console.log(`\t${key}`)
                    statusCount++
                }
            }
            if (statusCount === 0) {
                console.log(`\t-`)
            }
        }

        logTasksByStatus('To do')
        logTasksByStatus('In Progress')
        logTasksByStatus('Done')
    }
}


toDo.changeStatus("make a bed", "In Progress") // меняет статус задачи
toDo.addTask('have a walk'); // добавляет новую задачу
toDo.addTask('learn JS');
// toDo.deleteTask('have a walk'); // удаляет задачу
toDo.showList(); // показывает список всех задач
