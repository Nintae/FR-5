const todo = {
  list: {
  "create a new practice task": "In Progress", 
  "make a bed": "Done",
  "bake a pie": "In Progress", 
  "write a post": "Done",
  "to water flowers": "To Do",
  "do programming": "In Progress"
  }
};

let changeStatus = (task, status) => {
  if (task === "" || status === "") {
      console.log("Введите корректное значение")
  } else {
      todo.list[task] = status;
  }
};
let addTask = (task, status) => {
  if (task === "" || status === "") {
      console.log("Введите корректное значение")
  } else {
      todo.list[task] = status;
  }
};
let deleteTask = (task) => {
  if (task === "") {
      console.log("Введите корректное значение")
  } else {
      delete todo.list[task] ;
  }
};


const showList = () => {
  let a = false;
  for (const task in todo.list) {
      if (todo.list[task] === "To Do") {
          console.log(`${task}: ${todo.list[task]}`);
      }
  }
  for (const task in todo.list) {
      if (todo.list[task] === "In Progress"){
          console.log(`${task}: ${todo.list[task]}`)   
      }
  }
  for (const task in todo.list) {
      if (todo.list[task] === "Done"){
          console.log(`${task}: ${todo.list[task]}`)
          a = true
      }
  }
  if (a == false) {
      console.log("Nothing is Done")
  }
}


changeStatus("do programming", "Done") // меняет статус задачи
changeStatus("", "Done") // меняет статус задачи
addTask("have a walk", "To Do"); // добавляет новую задачу
deleteTask('write a post'); // удаляет задачу
showList();



