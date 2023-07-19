/*Переписать вашу программу TODO на объектах. Хранить все “задачи” в массиве и использовать методы массива чтобы добавлять, удалять, менять и выводить задачи. */

const list = [
  { name: "create a post", status: "In progress", priority: "low" },
  { name: "test", status: "Done", priority: "high" },
];

const IN_PROGRESS = { status: "In progress" };
const DONE = { status: "Done" };

const LOW = { priority: "low" };
const HGHT = { priority: "high" };

addTask("сделать ToDO");

addTask("на удадение");

deleteTask("на удадение");

changeStatus("test", "In progress");

changePriority("test", "low");

showTasks();

function addTask(name) {
  if (!list.find((i) => i.name === name)) {
    list.push({ name, status: "In progress", priority: "low" });
  } else {
    console.log("Такая задaча уже есть");
  }
}

function deleteTask(task) {
  const delTask = list.find((a) => a.name === task);
  const delTaskIndex = list.indexOf(delTask);
  if (delTask) {
    list.splice(delTaskIndex, 1);
    return;
  }
}

function changeStatus(task, status) {
  for (const i of list) {
    if (task === i.name && status === i.status) {
      console.log("Такой статус у задачи: " + `${task} ` + "- уже есть");
    } else if (task === i.name && status === DONE.status) {
      i.status = DONE.status;

      return;
    } else if (task === i.name && status === IN_PROGRESS.status) {
      i.status = IN_PROGRESS.status;

      return;
    } else if (
      task === i.name &&
      (status !== IN_PROGRESS.status || status !== DONE.status)
    ) {
      console.log(
        "В задаче: " + `${task} ` + "- " + "неправильно указан статус!"
      );
      return;
    }
  }
}

function changePriority(task, priority) {
  for (const i of list) {
    if (task === i.name && priority === i.priority) {
      console.log("Такой приоритет у задачи: " + `${task} ` + "- уже есть");
    } else if (task === i.name && priority === LOW.priority) {
      i.priority = LOW.priority;

      return;
    } else if (task === i.name && priority === HGHT.priority) {
      i.priority = HGHT.priority;

      return;
    } else if (
      task === i.name &&
      (priority !== HGHT.priority || priority !== LOW.priority)
    ) {
      console.log(
        "В задаче: " + `${task} ` + "- " + "неправильно указан приоритет!"
      );
      return;
    }
  }
}

function showTasks() {
  let noDone = 0;

  for (const i of list) {
    if (i.status === "In progress") {
      console.log(`"${i.name}": ${i.status} - ${i.priority}`);
    }
  }
  console.log();
  for (const i of list) {
    if (i.status === "Done") {
      console.log(`"${i.name}": ${i.status} - ${i.priority}`);
      noDone = true;
    }
  }

  if (noDone == 0) {
    console.log("\n Nothing is Done");
  }
}
