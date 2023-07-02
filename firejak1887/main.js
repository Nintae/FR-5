let a=1
let b=2
const calc =  (a, b) => {
switch (operation){
        case 'add':
         return a + b;
                        
         case 'multi':
         return a * b;
         
         case 'subtruct':
         return a % b;
            
}
}

console.log(calc(1, 2, 'add'));
console.log(1, 2, 'multi');
console.log(1, 2, 'subtruct');