const numArray = [];
const animals = ['cat', 'dog', 'elephant', 'tiger', 'lion'];

function getNumberRandom(numArray) {
    for (let i = 0; i < 101; i++) {
        numArray.push(Math.floor(Math.random() * 100));
    };
    return numArray;
};

function logEachElement(numArray) {
    getNumberRandom(numArray);
    numArray.forEach(element => {
        console.log(`Number is ${element}`);
    });
};

function firstSevenCharString(array) {
    for (string of array) {
        if (string.length > 6) {
            result = string;
            break;
        } else {
            result = 'Слова больше 7 букв не найдено';
        }
    }
    return console.log(result);
}

const sevenCharWord = animals.filter(word => word.length > 7);

logEachElement(numArray);
firstSevenCharString(animals);
console.log(sevenCharWord);

const arrayNumbers = [1, 11, -2, 3, -10, 4];
const positiveArrayNumbers = arrayNumbers.filter(number => number > 0);
console.log(positiveArrayNumbers);
const absoluteArrayNumbers = arrayNumbers.map(number => Math.abs(number));
console.log(absoluteArrayNumbers);
const sortAscendingNumbers = arrayNumbers.sort((a, b) => a - b);
const sortDescendingNumbers = arrayNumbers.sort((a, b) => b - a);
console.log(arrayNumbers);
console.log(sortAscendingNumbers);
console.log(sortDescendingNumbers);
