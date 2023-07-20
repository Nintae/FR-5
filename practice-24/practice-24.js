let toDoList = ['почитать', 'помыть посуду', 'помыть машину', 'посадить цветы'];
  const addTask = (task) => toDoList.push(task);

  const deleteTask = (task) => {
    let index = toDoList.indexOf(task)
    if (index > -1) {
        toDoList.splice(index, 1)
    };
  };
  const showToDoLost = () => {
    console.log("to do:");
    for (const task of toDoList) {
        console.log(task);
    };
  };

  addTask('тренировка');
  deleteTask("помыть посуду");
  showToDoLost();