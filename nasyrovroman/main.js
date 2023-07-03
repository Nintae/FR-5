/*  function calc(a, b, option) {
    if (option == 'add') {
        return a + b
 } else if (option == 'multi') {
    return a * b
 } else if (option == 'subtract') {
    return a - b
 }}

 let result = calc(1, 2, 'subtract');
 console.log(result) */
 
 function calc (a, b, option) { 
    switch (option) {
        case 'add':
            return a + b;
        case 'multi':
            return a * b
        case 'subtract':
            return a - b;
        default:
            return 'операция не выполнена' 
    }
 }

 console.log(calc(1, 2, 'add'));
 console.log(calc(1, 2, 'multi'));
 console.log(calc(1, 2, 'subtract'));
 console.log(calc(1, 2, 'nx'));

