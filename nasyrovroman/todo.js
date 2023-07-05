const STATUS = {
  In_progress: "In progress",
  To_Do: "To Do",
  Done: "Done",
};

const ToDo = {
  list: {
    "Сделать ToDo для strada": STATUS.In_progress,
    "Сходить в душ": STATUS.Done,
    "Выйти на прогулку": STATUS.To_Do,
    "Провести тренировку в бассейне": STATUS.Done,
  },
  methods: {
    changeStatus: (task, status) => (ToDo.list[task] = status),
    addTask(task, status) {
      ToDo.list[task] = status;
    },
    deleteTask: (task) => delete ToDo.list[task],
    showList: () => {
      let doneResult = "";
      (inProgressResult = ""), (todoResult = "");
      for (let task in ToDo.list) {
        if (ToDo.list[task] == STATUS.Done) {
          console.log("Done:", (doneResult = `${task}`));
        }
      }
      for (let task in ToDo.list) {
        if (ToDo.list[task] == STATUS.In_progress)
          console.log("In progress:", (inProgressResult = `${task}`));
      }
      for (let task in ToDo.list) {
        if (ToDo.list[task] == STATUS.To_Do)
          console.log("To Do:", (todoResult = `${task}`));
      }
    },
  },
};

ToDo.methods.changeStatus("Сделать ToDo для strada", STATUS.Done);
ToDo.methods.addTask("Проверить код", STATUS.In_progress);
ToDo.methods.addTask("Не забывать глубоко дышать", STATUS.In_progress)
ToDo.methods.deleteTask("Провести тренировку в бассейне");
ToDo.methods.changeStatus("Проверить код", STATUS.Done)
ToDo.methods.showList();

/* console.log(ToDo.list); */
