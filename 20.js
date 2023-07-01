const tasks = {
	"create a new practice task": "In Progress", 
	"make a bed": "Done", 
	"write a post": "To Do",
}


const showList = () => {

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

  const changeStatus = (name, status) => tasks[name] = status;
  const addTask = (name) => tasks[name] = "To Do";
  const deleteTask = () => delete tasks.name;
  
  
changeStatus("write a post", "Done") 
addTask('have a walk'); 
deleteTask('have a walk'); 
showList(tasks);