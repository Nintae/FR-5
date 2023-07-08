//1

let numbers = [1, 2, 3, 4, 5];

numbers.forEach(function(number) {

  console.log(Number is ${number});
})

//2

let words = ['cat', 'dog', 'elephant', 'tiger', 'lion'];

let word = words.find(function(word) {
  
    return word.length > 7; 
});

console.log(word);

//3

let numbers = [1, 11, -2, 3, -10, 4];

let negatives = numbers.filter(function(number) {
 
  return number < 0;
});

console.log(negatives);

//4

const numbers = [1, 11, -2, 3, -10, 4];

let absolut = numbers.map((number) => Math.abs(number));

console.log(absolut);

//5 

const numbers = [1, 11, -2, 3, -10, 4];

const sortedNumbers = numbers.sort((a, b) => b - a);

console.log(sortedNumbers);