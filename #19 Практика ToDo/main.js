const user = {
  list: {
    "create a new practice task": "In Progress", 
    "make a bed": "Done", 
    "write a post": "To Do",
  },

  

  addTask(key , value) {
   this.list[key] = value;
  },                            

  showList() {
    for(let key in this.list) {
      console.log(`${key} ` + `${this.list[key]}`)
    }

    

  },
  
  deleteTask(task) {
  delete this.list[task];
},

 changeStatus(key, value){
  this.list[key] = value
 
},
//deleteAllTask (){
 // this.list= {}

//}
 
 
 };
  user.addTask("have a walk :",'good' )
  user.deleteTask('have a walk :')
  user.changeStatus("create a new practice task","complite")
  
  //user.deleteAllTask()
  user.showList()





