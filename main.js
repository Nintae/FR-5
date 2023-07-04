
let a = +prompt("Введите цифру", "");
let b = +prompt("Введите цифру ", "");
let operation = prompt("Выполните действие", "");
const calc = (a, b, operation) =>{
  switch(operation){
     case "add" :
     return alert( a + b);
       
      case "multi" :
      return  alert(a * b);
        
      case "subtract" :
      return  alert(a - b);
      
      default:
         alert("не число либо не верное действие");
    }
 };

 let result = calc( a, b, operation);