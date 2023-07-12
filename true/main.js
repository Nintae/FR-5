const STATUSES = {
    IN_PROGRESS : "In progress",
    DONE : "Done",
    TO_DO : "ToDo",
  };

  const PRIORITES = {
    low : "low",
    high :"high",
  };
  
  const todoList = [
    {task : "Work in fabrick" , status : STATUSES.IN_PROGRESS , priority : PRIORITES.low},
    {task : "Feed cats", status : STATUSES.IN_PROGRESS , priority : PRIORITES.high},
  ];

  

  function addTask(task , status = STATUSES.TO_DO , priority = PRIORITES.low){
    todoList.push({task , status , priority });
  };
  addTask("make a bed" );
  
 
  function deleteTask(task) {
     const remoteTask =  todoList.splice(task ,1); 
  };
 



  function showToDo() {
    todoList.forEach(item => {
      console.log(`${item} + `);
    });
  }


//   function changeStatus(task, status) {
//     todoList.splice(task,status);
//   };
//   changeStatus("make a bed", STATUSES.DONE);
//   showToDo();

  addTask("Проверить функцию добавления таски", STATUSES.IN_PROGRESS);
  showToDo();

  deleteTask("make a bed");
  deleteTask('Work in fabrick');

  addTask("запустить терминал", STATUSES.IN_PROGRESS, PRIORITES.high);
  showToDo();
  