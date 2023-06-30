// toDoList

const toDoList = {
    "Read book" : "ToDo",
    "Clean room" : "In progress",
    "Brush Teeth":"Done",
    "Eat healhy":"In progress",
  };
  
  function changeStatus(task, status) {
    toDoList[task] = status;
  }
  
  function deleteTask(task){
    delete toDoList[task];
  }
  
  function addTask (task){
    toDoList[task] = "ToDo";
  }
  

  function showToDoList() {
    for(const task in toDoList){
      console.log(task+ ':'+ toDoList[task]);
    }
  }

  
  addTask("Study JS");
  
  changeStatus("Read book","Done");
  
  deleteTask("Read book");
  
  showToDoList(toDoList);

  
    //   Я не смогла сделать задачу для самых смелых :(