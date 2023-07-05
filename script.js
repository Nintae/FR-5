const list = {
    "creat a task": "In Progress",
    "Write a post": "To Do",
    "buy a dog": "Done"
}

function addTask(name, value) {
    list[name] = value
     }

function deleteTask(name) {
    delete list[name]
     }

function changeTask(name,status) {
        list[name] = status
     }
let ToDo = "ToDo:" + "\n";
let InProgress = "In Progress: " + "\n";
let Done = "Done: " + "\n";
function showList(){
    for (key in list){
            if(list[key] == "To Do"){
                 ToDo += "\t" + key + "\n";
            }else if(list[key] == "In Progress"){
                    InProgress += "\t" + key + "\n";
             }else if(list[key] == "Done"){
                    Done += "\t" + key + "\n";
             }else{
                console.log("The list is empty")
        }
    }
       
   
    console.log(ToDo, InProgress, Done)
}
changeTask( "Write a post", "In Progress")
deleteTask("creat a task")
addTask("Buy a Nigger", "Done");
showList();
