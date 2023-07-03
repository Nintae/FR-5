const taskStatus = {
    'In progress': '',
    'Done': '',
    'To do': '',
}

const taskList = {
    list: {
    'create a new practice task': 'In progress',
    'make a bed': 'To do',
    'write a post': 'Done',
    },

    addTask(task){
        if(task in this.list){
            console.log('This task already exist');
        }else{
            this.list[task] = 'To do';
        }
    },
    deleteTask(task){
        delete this.list[task];
    },
    
    changeStatus(task,status){
        this.list[task] = status;

    },

    
    }  
    function showList(){
        for(const task in taskStatus){
            let statusCheck;
            console.log(task + ':');
        for(const key in taskList.list){
            if(taskList.list[key] === task){
                console.log(`\t ${key}`);
                statusCheck = true;
               }
            }
            if(statusCheck != true){
                console.log('-');
    
            }
        }
     
    }
