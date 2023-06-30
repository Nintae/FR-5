
const tasks = {
	"Wake up": "In Progress", 
	"Coaching": "Done", 
	"Strada": "To Do",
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
    delete tasks[name]
  }


changeStatus("write a post", "Done") 
addTask('Breakfast'); 
deleteTask('Breakfast'); 
showList(tasks);