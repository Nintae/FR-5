let taskList = ['пробежка', 'притовить еду', 'убраться в квартире']

taskList.shift()

console.log(taskList)

taskList.unshift('полить цветы')

console.log(taskList)

taskList.pop()

console.log(taskList)

taskList.push('выпить чай')

console.log(taskList)

for (const task of taskList) {
  console.log(task)
}