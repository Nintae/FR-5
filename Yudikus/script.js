const STATUS_TODO = 'To Do';
const STATUS_DONE = 'Done';
const STATUS_IN_PROGRESS = 'In Progress';

const list = {
	"create a new practice task": "In Progress", 
	"make a bed": "Done", 
	"write a post": "To Do",
   "work": "Done",
   "swim": 'To Do'
}


const addTask = (name) => list[name] = STATUS_TODO;

const deleteTask = (name) =>{
   if (name in list){
      delete list[name]
   }else {
      console.log('No such task')
   }
}

const changeStatus = (name, status) => list[name] = status;

function showList(){
let status1 = 0;
let status2 = 0;
let status3 = 0;
    for(key in list){
       if (list[key] === STATUS_TODO){
        console.log(key + ' : ' + STATUS_TODO)
        status1++
       }
    };

    for(key in list){
        if (list[key] === STATUS_DONE){
         console.log(key + ' : ' + STATUS_DONE)
         status2++
        }
     };

     for(key in list){
        if (list[key] === STATUS_IN_PROGRESS){
         console.log(key + ' : ' + STATUS_IN_PROGRESS)
         status3++
        }
     };
     if (status1 === 0){
        console.log('Nothing to do')
     }else if(status2 === 0){
        console.log('Nothing done')
     }else if(status3 === 0){
        console.log('Nothing in progress')
     }
}

showList()