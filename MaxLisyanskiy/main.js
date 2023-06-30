const PROGRESS = "In Progress";
const TODO = "To Do";
const DONE = "Done";

const KEY_AND_VALUE_REQUIRED =
  "Error: Необходимо указать название или значение задачи!";
const KEY_REQUIRED = "Error: Необходимо указать название задачи!";
const TASK_ALREADY_EXIST = "Error: Задача с таким именем уже создана!";
const TASK_NOT_EXIST = "Error: Задачи с таким именем не существует!";
const VALUE_NOT_EXIST = "Error: Такой тип операции не существует!";
const TASK_CREATED = "Success: Задача успешно создана!";
const TASK_UPDATED = "Success: Задача успешно обновлена!";
const TASK_DELETED = "Success: Задача успешно удалена!";

function checkOperation(operation) {
  if (
    operation &&
    (operation === PROGRESS || operation === TODO || operation === DONE)
  ) {
    return true;
  }

  return false;
}

const list = {
  "create a new practice task": "To Do",
  "make a bed": "To Do",
  "write a post": "In Progress",
  "add solution for this task": "Done",

  changeStatus(key, value) {
    if (!key || !value) {
      console.log(KEY_AND_VALUE_REQUIRED);
    } else if (!this[key]) {
      console.log(TASK_NOT_EXIST);
    } else if (!checkOperation(value)) {
      console.log(VALUE_NOT_EXIST);
    } else {
      this[key] = value;
      console.log(TASK_UPDATED);
    }
  },

  addTask(key) {
    if (!key) {
      console.log(KEY_REQUIRED);
    } else if (this[key]) {
      console.log(TASK_ALREADY_EXIST);
    } else {
      this[key] = TODO;
      console.log(TASK_CREATED);
    }
  },

  deleteTask(key) {
    if (!key) {
      console.log(KEY_REQUIRED);
    } else if (!this[key]) {
      console.log(TASK_NOT_EXIST);
    } else {
      delete this[key];
      console.log(TASK_DELETED);
    }
  },

  showList() {
    let isTodoNotEmpty, isProgressNotEmpty, isDoneNotEmpty;

    for (const key in this) {
      if (typeof this[key] === "string") {
        console.log(`"${key}": ${this[key]}`);

        switch (this[key]) {
          case TODO:
            isTodoNotEmpty = true;
            break;
          case PROGRESS:
            isProgressNotEmpty = true;
            break;
          case DONE:
            isDoneNotEmpty = true;
            break;
        }
      }
    }

    isTodoNotEmpty ?? console.log(`Nothing is ${TODO}`);
    isProgressNotEmpty ?? console.log(`Nothing is ${PROGRESS}`);
    isDoneNotEmpty ?? console.log(`Nothing is ${DONE}`);
  },

  showListAdvanced() {
    let todoResult = "",
      progressResult = "",
      doneResult = "";

    for (const key in this) {
      if (typeof this[key] === "string") {
        const keyText = `\t"${key}"\n`;

        switch (this[key]) {
          case TODO:
            todoResult += keyText;
            break;
          case PROGRESS:
            progressResult += keyText;
            break;
          case DONE:
            doneResult += keyText;
            break;
        }
      }
    }

    console.log(`
      Todo: 
      ${todoResult.length !== 0 ? todoResult : "\t-"}
      In Progress:
      ${progressResult.length !== 0 ? progressResult : "\t-"}
      Done:
      ${doneResult.length !== 0 ? doneResult : "\t-"}
    `);
  },
};

// changeStatus
list.changeStatus("", "");
list.changeStatus("write a book", DONE);
list.changeStatus("write a post", "Checked");
list.changeStatus("make a bed", PROGRESS);
console.log("\n");

// addTask
list.addTask("");
list.addTask("write a post");
list.addTask("write a book");
console.log("\n");

// deleteTask
list.deleteTask("");
list.deleteTask("make a shower");
list.deleteTask("add solution for this task");
console.log("\n");

// showList
list.showList();
console.log("\n");

// showListAdvanced
list.showListAdvanced();
