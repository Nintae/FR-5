const STATUS = {
  TODO: "To Do",
  IN_PROGRESS: "In Progress",
  DONE: "Done"
}

const list = {
	"create a new practice task": STATUS.IN_PROGRESS, 
	"make a bed": STATUS.DONE, 
	"write a post": STATUS.TODO,
  "play a game": STATUS.TODO
}

const ERRORS = {
  NOT_FOUND: "Task was not found, add the task",
  NOT_EXIST: ": The task does not exist"
}

const changeStatus = (task, status) => {
  if (task === "" || status ==="") {
    console.log (task + ERRORS.NOT_FOUND)
  } else if (list[task]) {
    list[task] = status;
} else console.log(task + ERRORS.NOT_EXIST);
}

const addTask = (task) => {
  if (task === "") {
    console.log (task + ERRORS.NOT_FOUND)
  } else list[task] = STATUS.TODO
}

const deleteTask = (task) => {
  if (task === "") {
    console.log (task + ERRORS.NOT_FOUND)
  } else if (list [task]) {
    delete list[task];
  } else console.log(task + ERRORS.NOT_EXIST);
}


const showList = () => {

  let counter = 0;

  console.log(STATUS.TODO + ":");
  for (const task in list) {
    if (list[task] === STATUS.TODO) {
      console.log("\t" + task);
    }
  }

  console.log(STATUS.IN_PROGRESS + ":");
  for (const task in list) {
    if (list[task] === STATUS.IN_PROGRESS) {
      console.log("\t" + task);
    }
  }

  console.log(STATUS.DONE + ":")
  for (const task in list) {
    if (list[task] === STATUS.DONE) {
      console.log("\t" + task);
   counter++;
    }
  }

  switch (counter) {
    case 0: console.log("\t" + "-");
    break;
   }
  }


changeStatus("write a post", STATUS.IN_PROGRESS); 
changeStatus("make a bed", STATUS.TODO);
changeStatus("");

addTask("have a breakfast");
addTask("make a tea", STATUS.TODO);
addTask("have a bath",STATUS.TODO);

// changeStatus("make a tea", STATUS.DONE);
// changeStatus("have a bath", STATUS.DONE);

deleteTask("play a game");
deleteTask("watch a movie");

showList();

