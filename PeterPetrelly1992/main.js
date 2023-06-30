const IN_PROGRESS = "In Progress";
const DONE = "Done";
const TO_DO = "To Do";

const list = {
  "create a new practice task": IN_PROGRESS, 
	"make a bed": DONE, 
	"write a post": TO_DO,
}

function chacgeStatus(task,status){
  let checkTask = false;
  for (let key in list){
    if (key === task){
      list[key] = status;
      checkTask = true;
    } 
  }

  if (!checkTask){
    console.log("такой задачачи нет")
  }
}

function addTask(task){
  for(let key in list){
    if (key === task){
      console.log("такая задача уже существует")
    } else {
      list[task] = TO_DO;
    }
  }
}

function deleteTask(task){ 
  let checkTask = false;
  for (let key in list){
    if (task === key){
      delete list[key]
      checkTask = true;
    } 
  }

  if (!checkTask) {
    console.log("такую задачу нельзя удалить потому что ее не существует")
  }
}

function showList(){
  let checkToDo = false;
  let checkInProgres = false;
  let checkDone = false;
  for ( let key in list){
    if(list[key] === TO_DO){
      checkToDo = true;
      console.log(key + ": " + list[key])
    } 
  }
  console.log("\b")
  
  for ( let key in list){
    if(list[key] === IN_PROGRESS){
      checkInProgres = true;
      console.log(key + ": " + list[key])
    } 
  }
  console.log("\b")

  for ( let key in list){
    if(list[key] === DONE){
      checkDone = true;
      console.log(key + ": " + list[key])
    } 
  }

  switch(false){
    case checkToDo:
      console.log(`Nothing is ${TO_DO}`)
    case checkInProgres:
      console.log(`Nothing is ${IN_PROGRESS}`)
    case checkDone:
      console.log(`Nothing is ${DONE}`)
  }
}
console.log("\b")

chacgeStatus("create a new practice task", TO_DO);
chacgeStatus("make a bed", TO_DO);
chacgeStatus("write a post", IN_PROGRESS)
showList();






