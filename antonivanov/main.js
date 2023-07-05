const tasks = [];

const addTask = (task) => {
  tasks.push(task);
};

const deleteTask = (task) => {
  const index = tasks.indexOf(task);
  if (index > -1) {
    tasks.splice(index, 1);
  }
};

const showTasks = () => {
  console.log("Список задач:");
  tasks.forEach((task, index) => {
    console.log(`${index + 1}. ${task}`);
  });
};

addTask("Тренировка");
addTask("Купить одежду");
addTask("Выйти на прогулку");

showTasks();

deleteTask("Тренировка");

showTasks();
