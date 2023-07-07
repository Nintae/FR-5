// 1-ая задача по выводу целых чисел
const numbers = [1, 3, 5, 7, 9];

numbers.forEach(number => {
    console.log(`Number is ${number}`);
}); 


// 2-ая задача с поиском слова
const TARGET_LENGTH = 7;
const words = ['cat', 'dog', 'elephant', 'tiger', 'lion'];

const longWord = words.find(word => word.length > TARGET_LENGTH);
console.log(longWord);


// 3-я задача с filter
const nums = [1, 11, -2, 3, -10, 4];

const negativeNums = nums.filter(num => num < 0);
console.log(negativeNums);


// 4-ая задача с map
const absoluteNums = nums.map(int => Math.abs(int));
console.log(absoluteNums);


// 5-ая задача с sort
const sortedNumbers = nums.sort((a, b) => b - a);
console.log(sortedNumbers); 