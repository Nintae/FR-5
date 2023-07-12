function calc(operation, a, b) {
  if (operation === 'add') {
    return a + b;
  } else if (operation === 'subtract') {
    return a - b;
  } else if (operation === 'multi') {
    return a * b;
  } else {
    return NaN;
  }
}

function calc(operation, a, b) {
  switch (operation) {
    case 'add':
      return a + b;
    case 'subtract':
      return a - b;
    case 'multi':
      return a * b;
    default:
      return NaN;
  }
}