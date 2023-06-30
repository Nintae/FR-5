
const tasks = {
	"create a new practice task": "In Progress", 
	"make a bed": "Done", 
	"write a post": "To Do",
}

  function showList() {
    console.log(tasks)
  }

  function changeStatus(name, status) {
    tasks[name] = status;
  }

  function addTask(name) {
    tasks[name] = "To Do";
  }
  
  function deleteTask(name) {
    delete tasks.name
  }
  
  
changeStatus("write a post", "Done") 
addTask('have a walk'); 
deleteTask('have a walk'); 
showList(tasks);