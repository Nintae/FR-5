const to_do = {
        list : {
            'wash up' : 'done',
            'have breakfast' : 'done',
            "mission STRADA" : 'in progress',
            'relax' : 'to do'
        }
}

function changeStatus (task, status) {   
    if(task in to_do.list) {
        switch (status) {
            case 'to do': 
                to_do.list[task] = 'to do'
                break;

        case 'done' :
            to_do.list[task] = 'done'
            break;

        case 'in progress' : 
            to_do.list[task] = 'in progress'
            break;

        default : 
            to_do.list[task] = 'NO STATUS'
            break;
     }
    }
   }

function addTask(task) {
    to_do.list[task] = 'to do'  
}

function deleteTask(task) {
    delete to_do.list[task];
}

function showList() {
    console.log(to_do.list)
}

addTask('Поиграть');
deleteTask('wash up');
changeStatus('mission STRADA', 'done');
showList();