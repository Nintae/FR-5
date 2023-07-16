integerNumber = [1,2,3,4,5,6,7,8,9,10];
integerNumber.forEach(number => {
    console.log(`Number is ${number}`)
});

animals = ['cat', 'dog', 'elephant', 'tiger', 'lion'];
const longWord = animals.find(animal => animal.length >= 7);
console.log(longWord);

numbers = [1, 11, -2, 3, -10, 4];
const negativeNumbers = numbers.filter (number => number < 0);
console.log(negativeNumbers);
const absoluteNumbers = numbers.map (number => Math.abs(number));
console.log(absoluteNumbers);
const sortedNumbers = numbers.sort((a, b) => b - a);
console.log(sortedNumbers); 
