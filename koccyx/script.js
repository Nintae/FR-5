let arr = [1,2,3,4,5];

arr.forEach((elem) => {
    console.log(`Number is ${elem}`);
});

let animals = ['cat', 'dog', 'elephant', 'tiger', 'lion'];
let longWord = animals.find((word) => word.length > 7);
console.log(longWord);

let array = [1, 11, -2, 3, -10, 4];

let negativeArray = array.filter((num) => num < 0);
console.log(negativeArray);

let abslouteArray = array.map((num) => Math.abs(num));
console.log(abslouteArray);

let sortedArray = array.sort((num1, num2) => num1 - num2)
console.log(sortedArray);