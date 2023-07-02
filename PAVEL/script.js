
 function calc(a,b,operation){
     if(operation == "add"){
         return a+b;
     }else if(operation == "multi"){
         return a*b;
     }else if(operation == "subtract"){
         return a/b;
     }
 }
 console.log(calc(1,2,"add"));
 console.log(calc(3,7,"add"));

 function calc(a,b,operation){
     switch(operation){
         case "add":
             return a+b;
             break;

         case "multi":
             return a*b;
             break;

         case "subtract":
             return a/b;
            break;
     }
 }

 window.alert(calc(1,2,"add"));