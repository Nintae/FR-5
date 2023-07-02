const LIST_PROGRES = {
  IN_PROGRESS: "In Progress",
  DONE:"Done",
  TO_DO: "To Do",
}

const CONSOLE_COLORS = {
  ANSI_GREEN: "\x1b[32m",
  ANSI_YELLOW: "\x1b[33m",
  ANSI_CYAN: "\x1b[36m",
  ANSI_PURPULLE: "\x1b[35m",
  ANSI_RESET: "\x1b[0m",
  ANSI_RED: "\x1b[41m"
}

const ERRORS = {
  NO_TASK: `${CONSOLE_COLORS.ANSI_RED} не найдена!${CONSOLE_COLORS.ANSI_RESET}`,
  REPEATED_TASK: `${CONSOLE_COLORS.ANSI_RED} уже существует!${CONSOLE_COLORS.ANSI_RESET}`,
  UNKNOWN: `${CONSOLE_COLORS.ANSI_RED} Не известная ошибка!${CONSOLE_COLORS.ANSI_RESET}`,
}

const toDoColor = `To ${CONSOLE_COLORS.ANSI_PURPULLE}Do${CONSOLE_COLORS.ANSI_CYAN}:${CONSOLE_COLORS.ANSI_RESET}`;
const doneColor = CONSOLE_COLORS.ANSI_YELLOW + LIST_PROGRES.DONE + CONSOLE_COLORS.ANSI_CYAN + `:`;
const inProgressColor = LIST_PROGRES.IN_PROGRESS + CONSOLE_COLORS.ANSI_CYAN + `:`
const emptyList = (`    ${CONSOLE_COLORS.ANSI_CYAN}-${CONSOLE_COLORS.ANSI_RESET}`);

const list = {
  "create a new practice task": LIST_PROGRES.IN_PROGRESS, 
	"make a bed": LIST_PROGRES.DONE, 
	"write a post": LIST_PROGRES.TO_DO,
}

function chacgeStatus(task,status){
  let checkChangeStatus = false;
  for (let key in list){
    if (key === task){
      list[key] = status;
      checkChangeStatus = true;
    } 
  }

  if (!checkChangeStatus){
    let errorStatus = ERRORS.NO_TASK
    showError(task, errorStatus);
  }
}

function addTask(task){
  let checkAddTask = false;
  for(let key in list){
    if (key === task){
      let errorStatus = ERRORS.REPEATED_TASK
      showError(task, errorStatus);
    }
  }
  if(!checkAddTask){
    list[task] = LIST_PROGRES.TO_DO;
    checkAddTask = true;
  }
}

function deleteTask(task){ 
  let checkDeleteTask = false;
  for (let key in list){
    if (task === key){
      delete list[key]
      checkDeleteTask = true;
    } 
  }

  if (!checkDeleteTask) {
    let errorStatus = ERRORS.NO_TASK
    showError(task, errorStatus);
  }
}

function showList(){
  console.log("\b")
  let checkToDo = false;
  let checkInProgres = false;
  let checkDone = false;

  console.log(toDoColor);

  for ( let key in list){
    if(list[key] === LIST_PROGRES.TO_DO){
      checkToDo = true;
      showProperty(key);
    } 
  }
  if (!checkToDo) console.log(emptyList);

  console.log(inProgressColor);

  for ( let key in list){
    if(list[key] === LIST_PROGRES.IN_PROGRESS){
      checkInProgres = true;
      showProperty(key);
    } 
  }
  if (!checkInProgres) console.log(emptyList);

  console.log(doneColor);

  for ( let key in list){
    if(list[key] === LIST_PROGRES.DONE){
      checkDone = true;
      showProperty(key);
    } 
  }
  if (!checkDone) console.log(emptyList);

  console.log("\b");
}

let showProperty = (key) => console.log(`      `+ `${CONSOLE_COLORS.ANSI_GREEN}"${key}" ${CONSOLE_COLORS.ANSI_RESET}`);

let showError = (key, status) => console.log(`${CONSOLE_COLORS.ANSI_GREEN}Задача ${key} ${status}`)

chacgeStatus("create a new practice task", LIST_PROGRES.TO_DO);
chacgeStatus("make a bed", LIST_PROGRES.TO_DO);
chacgeStatus("write a post", LIST_PROGRES.IN_PROGRESS);
addTask("Strada");
deleteTask("Strada1");
addTask("Strada")
chacgeStatus("Strada1")
showList();