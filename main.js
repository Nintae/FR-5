const toDoList = [ 
	{name: 'погулять', status: 'In progress', priority: 'low'}, 
    {name: 'сходить на рыбалку', status: 'Done', priority: 'high'},
    {name: 'почитать', status: 'In progress', priority: 'high'}
];




function addTask(name, status, priority) {

    let checkName = toDoList.find(designation => designation.name === name)

    if (checkName) {
        console.log("Эта задача уже есть в списке")
    } else {
        toDoList.push({name, status, priority})
    };
}

function deleteTask(name) {

    let checkName = toDoList.find(designation => designation.name === name)

    if (checkName) {
        const numberDeleteTask = toDoList.findIndex(task => task.name === name)
        toDoList.splice(numberDeleteTask, 1)
    } else {
        console.log("Нельзя удалить того чего нет")
    };
}

function changeStatus(name, status) {

    let checkName = toDoList.find(designation => designation.name === name)

    if (checkName) {
        toDoList.forEach(task => {
            if (task.name === name) {
                task.status = status
            }
        });
        toDoList.map(condition => condition.status = status)
    } else {
        console.log("Нельзя поменять статус того чего нет")
    };
}
const statuses = [
    {status: "To Do"},
    {status: "In progress"},
    {status: "Done"}
]
function showList() {
    let counter = false

    statuses.forEach(condition => {
        console.log(condition.status + ":")

        toDoList.forEach(task => {
            if (task.status === condition.status) {
            console.log(`\t${task.name} , приоритетность: ${task.priority}`)
            counter = true
            }
        })
        if (counter === false) {
            console.log("\t-")
        }
    })
}





addTask('сделать зарядку','In progress','high')
deleteTask('сходить на рыбалку','In progress','low')
changeStatus('погулять','Done');
showList()






