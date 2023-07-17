 const STATUSES = {
    IN_PROGRESS: "IN_PROGRESS",
    DONE: "DONE",
    TO_DO: "TODO",
 };

 const PRIORITES = {
    LOW : "low",
    HIGH: "high",
 };

  const todoList = [
    {task: "write a list there", status: STATUSES.TO_DO, priority: PRIORITES.LOW},
  ];

  function addTask(task, status = STATUSES.TO_DO, priority = PRIORITES.LOW) {
    todoList.find(item => item.task === task)
    todoList.push({task, status, priority});
  };


  function showToDo() {

    todoList.forEach(item => {
     console.log(item);
    });
  };
  


  function deleteTask(task) {
   const taskIndex = todoList.findIndex(element => element.task === task);
    return todoList.splice(taskIndex, 1); 
  };

  function changeStatus(task , status) {
    let taskItem = todoList.findIndex(element => element.task === task);
      taskItem.status = status;
    };


  deleteTask("write a list there");

  addTask("feed cats", STATUSES.IN_PROGRESS, PRIORITES.HIGH);

  addTask("relax", STATUSES.TO_DO, PRIORITES.HIGH);
 

  deleteTask("feed cats");

  changeStatus("relax", STATUSES.IN_PROGRESS);
  showToDo();
