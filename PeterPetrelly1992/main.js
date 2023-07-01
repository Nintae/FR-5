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
  ANSI_RESET: "\x1b[0m"
}

const list = {
  "create a new practice task": LIST_PROGRES.IN_PROGRESS, 
	"make a bed": LIST_PROGRES.DONE, 
	"write a post": LIST_PROGRES.TO_DO,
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
  let checkTask = false;
  for(let key in list){
    if (key === task){
      console.log("такая задача уже существует")
    }
  }
  if(!checkTask){
    list[task] = LIST_PROGRES.TO_DO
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

  console.log(`To`+ CONSOLE_COLORS.ANSI_PURPULLE, `Do`+ CONSOLE_COLORS.ANSI_CYAN + `:`+ CONSOLE_COLORS.ANSI_RESET);

  for ( let key in list){
    if(list[key] === LIST_PROGRES.TO_DO){
      checkToDo = true;
      console.log(`      `+ `${CONSOLE_COLORS.ANSI_GREEN}"${key}" ${CONSOLE_COLORS.ANSI_RESET}`)
    } 
  }
  if (!checkToDo) console.log(`    ${CONSOLE_COLORS.ANSI_CYAN}-${CONSOLE_COLORS.ANSI_RESET}`)

  console.log(LIST_PROGRES.IN_PROGRESS + CONSOLE_COLORS.ANSI_CYAN + `:`);

  for ( let key in list){
    if(list[key] === LIST_PROGRES.IN_PROGRESS){
      checkInProgres = true;
      console.log(`      `+ `${CONSOLE_COLORS.ANSI_GREEN}"${key}" ${CONSOLE_COLORS.ANSI_RESET}`)
    } 
  }
  if (!checkInProgres) console.log(`    ${CONSOLE_COLORS.ANSI_CYAN}-${CONSOLE_COLORS.ANSI_RESET}`)

  console.log(CONSOLE_COLORS.ANSI_YELLOW + LIST_PROGRES.DONE + CONSOLE_COLORS.ANSI_CYAN + `:`);

  for ( let key in list){
    if(list[key] === LIST_PROGRES.DONE){
      checkDone = true;
      console.log(`      `+ `${CONSOLE_COLORS.ANSI_GREEN}"${key}" ${CONSOLE_COLORS.ANSI_RESET}`)
    } 
  }
  if (!checkDone) console.log(`    ${CONSOLE_COLORS.ANSI_CYAN}-${CONSOLE_COLORS.ANSI_RESET}`)

}
console.log("\b")

// chacgeStatus("create a new practice task", LIST_PROGRES.TO_DO);
// chacgeStatus("make a bed", LIST_PROGRES.TO_DO);
// chacgeStatus("write a post", LIST_PROGRES.IN_PROGRESS)
addTask("Strada")
showList();
