const a = +prompt('Введите первое число', '');
const b = +prompt('Введите второе чило', '');
const calc = prompt('Введите математическое действие', '');
const ADD = 'add'
switch(calc) {
    case 'add':
        alert(a + b);
        break;
    case 'multi':
        alert(a * b);
        break;
    case 'subtract':
        alert(a - b);
        break;
}
