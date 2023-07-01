
const list = {
    list2: {
      "create a new practice task": "In Progress",
        "make a bed": "Done",
          "Go cook dinner": "To Do",
            "Feed the cats": "To Do",
              "do exercises": "Done",
    },
  
      changeStatus( task , status ){
        list.list2[ task ]  = status;
      },
  
      addTask( task , status ){
          list.list2[ task ] = status
      },
  
      deleteTask( task ){
        delete this.list2[ task ];
        delete this.list2[ task ];
      },
  
      showList(status){
        for( let key in this.list2 ) {
           if( list.list2[key] === status ) {
             console.log(`${key} :` + ` ${this.list2[key]}`);
         }
       }
    }
  }
  
  list.changeStatus(["Go cook dinner"] , "Done");
  
       list.showList("Done");
  
  list.addTask("Make a pull request" , "To Do");
    list.addTask("Show your code in telegram" , "To Do");
  
      list.showList("To Do");
  
  list.deleteTask("Go cook dinner");
  
     list.showList("In Progress");
  
  