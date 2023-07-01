const todo = {}
const statusCount = {
  "To do": 0,
  "In Progress": 0,
  "Done": 0
}

function changeStatus(task, status){
  statusCount[`${todo[task]}`] -= 1;
  todo[task] = status;
  if (status in statusCount){
    statusCount[`${status}`] += 1;
  }else {
    statusCount[`${status}`] = 1;
  }
}

function addTask(task){
  todo[task] = "To do";
  statusCount["To do"] += 1;
}

function deleteTask(task){
  statusCount[`${todo[task]}`] -= 1;
  delete todo[task];
  
}

function showList(){
  for (taskStatus in statusCount){
    if (statusCount[`${taskStatus}`]){
      console.log(`${taskStatus}:`);
      for (task in todo){
        if (todo[`${task}`] === taskStatus){
          console.log(`    ${task}`);
        }
      }
    }
  }
  for (taskStatus in statusCount){
    if (!statusCount[`${taskStatus}`]){
      console.log(`${taskStatus}:\n    -`);

    }
  }
}


addTask("have a walk");
addTask("write a post");
addTask("In Progress task")
addTask("Remove this task");
addTask("Task with custom status");
addTask("Second task with custom status");
addTask("Task with another custom status");

deleteTask("Remove this task");

changeStatus("In Progress task", "In Progress")
changeStatus("Task with custom status", "Custom");
changeStatus("Second task with custom status", "Custom");
changeStatus("Task with another custom status", "Another Custom Status")

showList()