const list = [
  { name: 'have breakfast', status: 'Done', priority: 'high' },
  { name: 'make a flip', status: 'to do', priority: 'medium' },
  { name: 'create a post', status: 'in progress', priority: 'low' },
];


function addTask(name, status, priority) {
  list.push({ name, status, priority })
};

function deleteTask(index) {
  index = list.findIndex(task => task.name == index)
  if (index >= 0) {
    list.splice(index, 1)
  } else {
    console.log('Удалить не удалось, т.к задача не найдена!');
  }
};

function changeTask(index, name, status, priority) {
  index = list.findIndex(task => task.name == index)
  if (index >= 0) {
   list.splice(index, 1, { name, status, priority }) 
  } else {
    console.log('Изменить не удалось, т.к задача не найдена!');
  }
  
};

function showList() {
  list.forEach( list => console.log(list))
};

addTask('clean house', 'to do', 'low');
deleteTask('have breakfast')
changeTask('clean house', 'go to school', 'done', 'high')

showList();


// Переписать вашу программу TODO на объектах.Хранить все “задачи” в массиве и использовать методы массива чтобы добавлять, удалять, менять и выводить задачи. 
