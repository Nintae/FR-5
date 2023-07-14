const toDoList = [
    {task: 'Встать в 7:00', status: 'Done', priority: 'middle'},
    {task: 'Позавтракать', status: 'In progress', priority: 'low'},
    {task: 'Сделать зарядку', status: 'To Do', priority: 'high'}, 
    {task: 'Поработать над проектом', status: 'new task', priority: 'high'},
    {task: 'Сформировать отчеты', status: 'skipped', priority: 'low'}, 
];
const lastItem = toDoList.pop(); // Удалено 'Встать в 7:00'
let firstItem = toDoList.shift(); // Удалено 'Сформировать отчеты'
toDoList.push('Встретиться с друзьями'); // добавлено 'Встретиться с друзьями'
toDoList.unshift('Встать пораньше');
toDoList.splice(3, 0, 'Принять душ', 'Собраться на работу');
const sortedToDoList = toDoList.sort((task1, task2) => task1.status - task2.status);

console.log(sortedToDoList);
console.log(lastItem);
console.log(firstItem);