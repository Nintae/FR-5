function calc(operation, a, b) {
  switch (operation) {
    case 'add':
      return a + b;
      break;
    case 'multi':
      return a * b;
      break;
    case 'subtract':
      return a - b;
      break;
    default: return 'enter the correct value';
  }
}

console.log(calc('add', 1, 2)); // сложение
console.log(calc('multi', 1, 2)); // умножение
console.log(calc('subtract', 3, 2)); // вычитание