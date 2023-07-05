
    let toDoList = ['почитать', 'помыть посуду', 'помыть машину', ];
    
           let deletedTask = toDoList.splice(1, 1); //Удалил помыть посуду
    
               toDoList.unshift('посадить цветы');   //Добавил посадить цветы 

                        toDoList.splice(1, 0, 'помыть посуду'); 
    
     
   
console.log(toDoList); // Вывел все задачи =>удаленную,которую добавил и toDoList
 
