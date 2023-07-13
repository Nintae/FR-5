const numbers = [1, 11, -2, 3, -10, 4];
const negativeValuesIndex = numbers.filter(number => number < 0);
const absoluteNumber = numbers.map(number => Math.abs(number));
const sortedNumbers = numbers.sort((a, b) => b - a);
console.log(negativeValuesIndex); 
console.log(absoluteNumber);
console.log(sortedNumbers);