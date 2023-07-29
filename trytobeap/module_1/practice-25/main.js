// let numbers = Array.of(1, 2, 3, 4, 5);

// numbers.forEach(num => {
//     console.log(`Number is ${num}`);
// });


// const users = [
//     { name: 'Ivan', age: 18 },
//     { name: 'Petr', age: 25 },
//     { name: 'Anna', age: 20 }
//   ];

// let userSearching = users.find(user => user.name === "Petr");

// console.log(userSearching);


// const numbers = [1, 11, -2, 3, -10, 4];
// let firstNegativeNumIndex = numbers.findIndex(num => num < 0);

// console.log(`first neg num has the index - ${firstNegativeNumIndex}`);


// const animals = ['cat', 'dog', 'elephant', 'lion', 'tiger', 'lion'];
// let secondIndexLion = animals.indexOf('lion', 4);

// console.log(`secondIndexLion = ${secondIndexLion}, element = ${animals[secondIndexLion]}`);

// //Task
// let animals = ['cat', 'dog', 'elephant', 'tiger', 'lion'];
// let word = animals.find(animal => animal.length > 7);
// console.log(word);


// let animals = ['cat', 'dog', 'elephant', 'tiger', 'lion'];
// let longWords = animals.filter(animal => animal.length > 7);
// console.log(longWords);


// const users = [
//     { name: 'Ivan', age: 18 },
//     { name: 'Petr', age: 25 },
//     { name: 'Anna', age: 20 }
// ];

// let ageMore18 = users.filter(user => user.age > 18);
// console.log(ageMore18);

// //Task
// const numbers = [1, 11, -2, 3, -10, 4];
// const negativeNumbers = numbers.filter(num => num < 0);
// console.log(negativeNumbers);


// //Task
// const numbers = [1, 11, -2, 3, -10, 4];
// const absNumbers = numbers.map(num => Math.abs(num));
// console.log(absNumbers);


// // Task отсортировать массив по убыванию
// const numbers = [1, 11, -2, 3, -10, 4];
// const sortedNembers = numbers.sort((a, b) => b - a);
// console.log(sortedNembers);


// const animals1 = ['cat', 'dog', 'elephant'];
// const animals2 = ['tiger', 'lion'];
// const trash = ['fvdfvdrv', 'dvfghdvyh'];
// const animals = animals1.concat(animals2, trash);
// console.log(animals);

// const animals = ['cat', 'dog', 'elephant', 'tiger', 'lion'];
// const ANIMALS = animals.map(elem => elem.toUpperCase());
// console.log(ANIMALS);

// const users = [
//     { name: 'Ivan', age: 18 },
//     { name: 'Petr', age: 25 },
//     { name: 'Anna', age: 20 }
// ];
// const usersNames = users.map(user => user.name);
// console.log(usersNames);




// // !!!!!!!!!!!!!!!!! HARD TO UNDERSTAND AND REMEMBER !!!!!!!!!!!!!!!!!
// const numbers = [1, 11, -2, 3, -10, 4];
// const sortedNumbers = numbers.sort((a, b) => a - b);
// console.log(sortedNumbers);
// // !!!!!!!!!!!!!!!!! HARD TO UNDERSTAND AND REMEMBER !!!!!!!!!!!!!!!!!




// const arr1 = [1,2,3,4,5,6];
// const arr2 = [7,8,9,10,11];
// const leftShit = ['1aboba', '0aboba'];
// const array = arr1.concat(arr2, leftShit);

// console.log(array);

// const string = 'cat,dog,elephant';
// const arr = string.split(',');
// console.log(arr);

// const stringJoined = arr.join(',');
// console.log(stringJoined);


// // !!!!!!!!!!!!!!!!! CHANGE ORIGINAL ARRAY AS WELL !!!!!!!!!!!!!!!!!
// const words = ['cat', 'dog', 'elephant'];
// console.log('before reverse()', words);
// const reversedWords = words.reverse();
// console.log(reversedWords); // ['elephant', 'dog', 'cat']

// console.log('after reverse()', words);
// console.log(words); // ['elephant', 'dog', 'cat']
// // !!!!!!!!!!!!!!!!! CHANGE ORIGINAL ARRAY AS WELL !!!!!!!!!!!!!!!!!