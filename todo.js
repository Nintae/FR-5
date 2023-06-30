
const tasks = {
	"create a new practice task": "In Progress", 
	"make a bed": "Done", 
	"write a post": "To Do",
}


function showList() {

    const findKeys = (obj, expectedValue) => {
        const result = [];
      
        const entries = Object.entries(obj);
        for (const [key, value] of entries) {
          if (value === expectedValue) {
            result.push(key);
          }
        }
      
        return result;
      };

    console.log(`To Do: \n ${findKeys(tasks, "To Do")}`)
    console.log(`In Progress: \n ${findKeys(tasks, "In Progress")}`)
    console.log(`Done: \n ${findKeys(tasks, "Done")}`)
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