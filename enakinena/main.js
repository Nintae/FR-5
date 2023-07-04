const STATUS = {
  TO_DO: "To Do",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
};

const todoApp = {
  "go to the market": STATUS.DONE,
  "do yoga": STATUS.IN_PROGRESS,
  "practice programming": STATUS.TO_DO,
};

function addKey(name, value) {
  if (!(name in todoApp)) {
    todoApp[name] = value;
  } else {
    console.log("Свойство уже существует");
  }
}

function changeStatus(name, value) {
  if (name in todoApp) {
    todoApp[name] = value;
  } else {
    console.log("Свойства не существует");
  }
}

function deleteKey(name) {
  if (name in todoApp) {
    delete todoApp[name];
  } else {
    console.log("Удалять нечего");
  }
}

function showKey(name, value) {
  for (name in todoApp) {
    console.log(`${name} - ${todoApp[name]}`);
  }
}

// addKey("Lesnik Gribnoy", "In Progress");  Добавили новую задачу со статусом - В процессе

changeStatus("go to the market", STATUS.IN_PROGRESS); // Поменяли значение статуса - В процессе

// deleteKey("practice programming"); // Удалили свойство.

// deleteKey("solnce svetit");  // Удалять нечего.

showKey();
