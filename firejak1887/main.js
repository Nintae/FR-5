const calc =  (input, input2, operation) => {
         let input = +prompt()
         let input2 = +prompt()
         let operation = +prompt()
         let resout

   switch (operation) {
        case 'add':
        
                 alert(input + input2);  
                 break;  

        case 'multi':
 
                 alert(input * input2);
                 break;

        case 'subtruct':
           
                 alert(input % input2);
                 break;
                 
       default:
                alert("неверная функция");

            
}
}
calc()