let a = 1
let b = 2

const calc = (a, b, operation) => {
        switch (operation) {

                case  'add' :
                        return a + b;

                        
                case 'multi' :
                        return  a * b;
                        
                case 'subtract':
                        return b - a;
         
                        



        }
}
console.log(calc(1,2,'add'))
console.log(calc(1,2,'multi'))
console.log(calc(1,2,'subtract'))  
