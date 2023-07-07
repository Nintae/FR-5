const list = {
  'поиграть': 'in progress',
   'погулять': 'done',
   'выполнить задание': 'to do',
 }
 
 let toDo = 'to do';
 let inProgress = 'in progress';
 let done = 'done';
 
 function addTask(task, status) {
  list[task] = status;
 }
 
 function deleteTask(task) {
  delete list[task];
 }
 
 function changeTask(task, status) {
  if (list[task] !== undefined) {
      list[task] = status;
   }
   else {
   console.log('задача не существует');
   }
 }
     
 
 function showList(task) {
  for (task in list) {
    if (list[task] === inProgress) {
      console.log(`${task}: ${inProgress}`);
     }
   }
   
   for (task in list) {
    if (list[task] === done) {
      console.log(`${task}: ${done}`);
     }
   }
   
   for (task in list) {
    if (list[task] === toDo) {
      console.log(`${task}: ${toDo}`);
     }
   }
 }
 
 addTask('лечь спать пораньше', inProgress);
 addTask('словить жука', done);
 addTask('выпить воды', toDo);
 
 deleteTask('лечь спать пораньше');
 
 changeTask('словить жука', toDo);
 changeTask();
 showList();
 
 
 
 
 
 
 