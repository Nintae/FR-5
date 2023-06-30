const listToDo = {
    "create a new practice task": "In Progress", 
    "write a post": "To do"
}

function addTask(taskName){
    listToDo[taskName] = "To do";
}

addTask('makeApp');
addTask('makeEat');
addTask('Play computer');

function showList(){
    checkDone=false;
    checkInProgress = false;
    checkToDo=false;
    console.log("To do :");

    for(let task in listToDo){
        if(listToDo[task]==="To do"){
            checkToDo=true;
            console.log('\t'+'\"' +task+'\"' );
        }
    }

    if(checkToDo===false){
        console.log("\t-");
    }

    console.log("In Progress :");

    for(let task in listToDo){
        if(listToDo[task]==="In Progress"){
            checkInProgress=true;
            console.log('\t'+'\"' +task+'\"' );
        }
    }

    if(checkInProgress===false){
        console.log("\t-");
    }

    console.log("Done :");

    for(let task in listToDo){
        if(listToDo[task]==="Done"){
            checkDone=true;
            console.log('\t'+'\"' +task+'\"' );
        }
        
    }

    if(checkDone===false){
        console.log("\t-");
    }
}

function deleteTask(taskName){
    delete listToDo[taskName];
}

function changeStatus(taskName, taskStatus){
    if(taskName in listToDo){
        listToDo[taskName] = taskStatus;
    }
    
}

changeStatus('Play computer','In Progress');
changeStatus('makeEat','Done');
showList();


