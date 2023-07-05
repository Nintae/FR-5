let toDoList = new Array('почитать', 'помыть посуду', 'помыть машину');
let firstItem = toDoList.shift();
toDoList.unshift('посадить цветы');

toDoList.splice(1, 0, 'заняться спортом', 'мыть окна', 'почитать');
console.log(toDoList); // ['помыть посуду', 'помыть машину'];