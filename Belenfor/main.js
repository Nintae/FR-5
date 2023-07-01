let todoList = [
  { task: "create a new practice task", status: "To do" },
  { task: "write a song", status: "To do" },
  { task: "play a game", status: "To do" },
];

function showList() {
  todoList.forEach((item) => {
    console.log(`${item.task}: ${item.status}`);
  });

  const doneTasks = todoList.filter((item) => item.status === "Done");
  if (doneTasks.length === 0) {
    console.log("Nothing is Done");
  }
}

todoList[0].status = "In Progress";
todoList[2].status = "Done";

showList();


function showList() {
  const statusMap = {
    "To do": [],
    "In Progress": [],
    Done: [],
  };

  todoList.forEach((item) => {
    statusMap[item.status].push(item.task);
  });

  for (const status in statusMap) {
    if (statusMap[status].length > 0) {
      console.log(`${status}:`);
      statusMap[status].forEach((task) => {
        console.log(`\t"${task}"`);
      });
    } else {
      console.log(`${status}: -`);
    }
  }
}
