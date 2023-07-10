const STATUSES = {
  IN_PROGRESS: 'In progress',
  DONE: 'Done',
  TO_DO: 'To Do',
};
const PRIORITIES = {
  HIGH: 'high',
  LOW: 'low',
};

const list = [
  { name: 'create a post', status: STATUSES.IN_PROGRESS, priority: PRIORITIES.LOW },
  { name: 'play a tennis', status: STATUSES.DONE, priority: PRIORITIES.HIGH },
  { name: 'payment fruits', status: STATUSES.TO_DO, priority: PRIORITIES.HIGH },
];

const addTask = (name, status, priority) => {
  let task = false;
  list.forEach((item) => {
    if (item.name === 'To wash a car') {
      task = true;
      console.log('This task already exists');
    }
  });

  if (!task) {
    list.push({ name: name, status: status, priority: priority });
    console.log(`Add new task: ${name}`);
  }
};
addTask('To wash a car', STATUSES.DONE, PRIORITIES.HIGH);
console.log(list);

const deleteTask = (list) => list.splice(2, 2);
deleteTask(list);
console.log(list);

const changeStatus = (statuses) => {
  list.forEach((item) => {
    if (item.name == 'test') {
      item.status = statuses;
    }
    console.log(item.status);
  });
};
changeStatus('To Do');
console.log(list);

const showList = () => {
  let notTask = false;

  list.forEach((item) => {
    if (item.status === STATUSES.IN_PROGRESS) {
      console.log(`Task in progress: ${item.name}`);
    }
    if (item.status === STATUSES.DONE) {
      notTask = true;
      console.log(`Task is done: ${item.name}`);
    }
    if (item.status === STATUSES.TO_DO) {
      console.log(`Task is to do: ${item.name}`);
    }
  });

  if (!notTask) {
    console.log(`Task is not: ${STATUSES.DONE}`);
  }
};
showList();
