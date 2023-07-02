let input = +prompt('введите цифру', '')
let input2 = +prompt('введите цифру', '')
let operation = +prompt('введите значение', '')

const calc =  (input, input2, operation) => {
   switch (operation) {
        case 'add':

         return input + input2;
                        
         case 'multi':
         return input * input2;
         
         case 'subtruct':
         return input % input2;
            
}
}

alert(calc(1, 2, 'add'));
alert(calc(1, 2, 'multi'));
alert(calc(1, 2, 'subtruct'));