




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
