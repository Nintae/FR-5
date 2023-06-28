// Task 13. Switch calc

function calc(operation, a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') {
        return 'Не удалось найти значения';
    }

    switch (operation) {
        case "add":
            return a + b;
        case 'multi':
            return a * b;
        case 'sub':
            return a - b;
        default:
            return 'Операция не определена';
    }
}

console.log(calc('add',   1,  2));
console.log(calc('multi', 3,  4));
console.log(calc('sub',   6,  5));
console.log(calc('add',   2, '1'));
console.log(calc('added', 2,  1));