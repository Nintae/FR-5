const list = [{
        name: 'create a post',
        status: 'In progress',
        priority: 'low'
    },
    {
        name: 'sleep',
        status: 'To do',
        priority: 'high'
    },
    {
        name: 'make a breakfast',
        status: 'Done',
        priority: 'high'
    },
    {
        name: 'learn JS',
        status: 'To do',
        priority: 'high'
    },
    {
        name: 'go to walk',
        status: 'To do',
        priority: 'low'
    }
];

const addTask = (taskName, taskStatus, taskPriority) => {
    list.push({
        name: taskName,
        status: taskStatus,
        priority: taskPriority
    })
}

const deleteTask = (taskName) => {
    const elIndex = list.findIndex(el => el.name === taskName)
    list.splice(elIndex, 1)
}

const changeStatus = (taskName, taskStatus) => {
    const el = list.find(el => el.name === taskName)
    el.status = taskStatus
}

const changePriority = (taskName, taskPriority) => {
    const el = list.find(el => el.name === taskName)
    el.priority = taskPriority
}

const showList = () => {
    function logTasksByStatus(status) {
        let statusCounter = 0

        console.log(status);

        for (let task of list) {
            if (task.status === status) {
                console.log(`\t${task.name}`);
                statusCounter++
            }
        }

        if (statusCounter === 0) {
            console.log(`\t-`);
        }
    }

    logTasksByStatus('To do')
    logTasksByStatus('In progress')
    logTasksByStatus('Done')
}

addTask('meet a friend', 'To do', 'low')
deleteTask('go to walk')
changeStatus('create a post', 'Done')
changePriority('make a breakfast', 'low')
showList()

// console.log(list);
