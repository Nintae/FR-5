const list = [ 
  {name: 'create a post', status: 'In progress', priority: 'low'}, 
  {name: 'test', status: 'Done', priority: 'high'} 
];

const STATUS = {
    DONE: 'Done',
    IN_PROGRESS: 'In progress',
    TO_DO: 'To Do',
}
function addTask(name , status, priority) {
    list.push({
        name: `${name}`,
        status: `${status}`,
        priority: `${priority}`

    })
        
}

function deleteTask(name) {
   list.splice(name,1)
    
     }



     function changeTask(Newname,newStatus) {
        let index = list.findIndex(item => item.name == Newname);
        list[index].status = newStatus
     }


 
    function showList(){

        let Todo = "ToDo: " + "\n";
        let InProgress = "In Progress:"  + "\n";
        let Done = "Done:  "  + "\n";

        for (task of list){
          if(task.status == STATUS.TO_DO){
            Todo += task +"\n";
          }else if(task.status == STATUS.IN_PROGRESS){
            InProgress += task +"\n";  
          }else if(task.status == STATUS.DONE){
            Done += task +"\n";
          }else{
            return "I have't status";
          }
        console.log(list);
        return;
     }
    }

    
changeTask("create a post","To do")
addTask("make a bed", 'To Do', 'low')
addTask('buy a car', 'In Progress', 'high')
addTask('give cash', 'Done', 'low')
deleteTask("creat a post")
showList()

