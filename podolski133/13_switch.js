const ADD = 'add';
const MULTI = 'multi';
const SUBTRACT = 'subtract';

const calc = (operation, a, b) => {
  switch (operation) {
    case ADD:
      return a + b;
    case MULTI:
      return a * b;
    case SUBTRACT:
      return a - b;
    default:
      return 'Something is wrong';
  }
};

console.log(calc(ADD, 1, 2));
console.log(calc(MULTI, 1, 2));
console.log(calc(SUBTRACT, 3, 2));

// Было изначально так:

// const ADD = 'add';
// const MULTI = 'multi';
// const SUBTRACT = 'subtract';

// function calc(operation, a, b) {
//   switch (operation) {
//     case ADD:
//       return a + b;
//     case MULTI:
//       return a * b;
//     case SUBTRACT:
//       return a - b;
//     default:
//       return 'Something is wrong';
//   }
// }