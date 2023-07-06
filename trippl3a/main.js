const tasksList = ['write program', 'wash car', 'go to the bank']
console.log(tasksList.pop())
tasksList[0] = 'in progress'
console.log(tasksList)
tasksList.push('test', 'test', 'test')
console.log(tasksList.splice(2, tasksList.length - 2, 'test1'))
console.log(tasksList)
console.log(tasksList.slice(0, 2))
tasksList.shift()
for (const task of tasksList) {
    console.log(task)
}

function deleteTask(name) {
    let index = 0
    for (const task of tasksList) {
        if (task === name) {
            tasksList.splice(index, 1)
            return
        }
        index++
    }
    console.log(`Задача ${name} не найдена`) 
    return
}
deleteTask('test1')
deleteTask('any')
console.log(tasksList)
