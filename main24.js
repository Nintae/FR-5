const toDoList = new Array('Встать в 7:00', 'Позавтракать', 'Сделать зарядку', 'Поработать над проектом', 'Сформировать отчеты');
const lastItem = toDoList.pop(); // Удалено 'Встать в 7:00'
let firstItem = toDoList.shift(); // Удалено 'Сформировать отчеты'
toDoList.push('Встретиться с друзьями'); // добавлено 'Встретиться с друзьями'
toDoList.unshift('Встать пораньше'); // 'Встать пораньше'
toDoList.splice(3, 0, 'Принять душ', 'Собраться на работу');
console.log(toDoList); // осталось ['позавтракать', 'сделать зарядку', 'добраться до работы'];
console.log(lastItem);
console.log(firstItem)