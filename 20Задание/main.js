const calc = () => {
    let imput = +prompt('введите цыфру','');
    let imput2 = +prompt('введите цыфру','');
    let operation = prompt('введите действие','');


    switch (operation) {

                case  'add' :

                alert(imput + imput2) ;

                        break;
               case 'multi' :
                        alert(imput * imput2);
                        break;
               case 'subtract':
                       alert(imput2 - imput);
                       break;
                default:
                    alert('Неверная операция');




        }
}
calc()




const user = {
    list: {
      "create a new practice task": "In Progress", 
      "make a bed": "Done", 
      "write a post": "To Do",
    },
  
  
  
    addTask: (key , value) => user.list[key] = value,
                                
  
    showList: () =>{
      for(let key in user.list) {
        console.log(`${key} ` + `${user.list[key]}`)
      }
  
  
  
    },
  
    deleteTask:  (task) => delete user.list[task] ,
  
  
   changeStatus: (key, value) => user.list[key] = value,
  
  
  //deleteAllTask (){
   // this.list= {}
  
  //}
  
  
   };
    user.addTask("have a walk :",'good' )
    user.deleteTask('have a walk :')
    user.changeStatus("create a new practice task","complite")
  
    //user.deleteAllTask()
    user.showList()