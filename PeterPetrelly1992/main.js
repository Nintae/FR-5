const LIST_PROGRES = {
  TO_DO: "To Do",
  IN_PROGRESS: "In Progress",
  DONE:"Done",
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

const COLOR_STATUS = {
  TO_DO_COLOR : `To ${CONSOLE_COLORS.ANSI_PURPULLE}Do${CONSOLE_COLORS.ANSI_CYAN}:${CONSOLE_COLORS.ANSI_RESET}`,
  DONE_COLOR : CONSOLE_COLORS.ANSI_YELLOW + LIST_PROGRES.DONE + CONSOLE_COLORS.ANSI_CYAN + `:` + CONSOLE_COLORS.ANSI_RESET,
  IN_PROGRES_COLOR : LIST_PROGRES.IN_PROGRESS + CONSOLE_COLORS.ANSI_CYAN + `:` + CONSOLE_COLORS.ANSI_RESET,
  EMPTY_LIST_COLOR : (`    ${CONSOLE_COLORS.ANSI_CYAN}-${CONSOLE_COLORS.ANSI_RESET}`),
}

const list = {
"create a new practice task": LIST_PROGRES.IN_PROGRESS, 
"make a bed": LIST_PROGRES.DONE, 
"write a post": LIST_PROGRES.TO_DO,
}

LIST_PROGRES.TO_DO = COLOR_STATUS.TO_DO_COLOR;
LIST_PROGRES.IN_PROGRESS = COLOR_STATUS.IN_PROGRES_COLOR;
LIST_PROGRES.DONE = COLOR_STATUS.DONE_COLOR;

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

function printStatus(status){
  isEmpity = true;
  console.log(`${status}`)

  for (let key in list){
      if (list[key] === status){
          console.log(`      `+ `${CONSOLE_COLORS.ANSI_GREEN}"${key}"${CONSOLE_COLORS.ANSI_RESET}`)
          isEmpity = false;
      }
  }

  if(isEmpity){
      console.log(COLOR_STATUS.EMPTY_LIST_COLOR)
  }
}

function showList(){
  for (let key in LIST_PROGRES){
      printStatus(LIST_PROGRES[key])
  }
}

let showError = (key, status) => console.log(`Задача ${key} ${status}`)

chacgeStatus("make a bed", LIST_PROGRES.TO_DO)
chacgeStatus("create a new practice task", LIST_PROGRES.TO_DO)
chacgeStatus("write a post", LIST_PROGRES.IN_PROGRESS)
showList();