let toDoList = [];

toDoList.push('проснуться', 'сделать зарядку', 'позавтракать', 'почистить зубы')
const removedEl = toDoList.shift()

console.log(toDoList, removedEl);

toDoList.splice(2, 0, 'помыть посуду')

for (let value of toDoList) {
    console.log(value);
}
