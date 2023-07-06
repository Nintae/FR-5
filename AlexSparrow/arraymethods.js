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


// logEachElement(numArray);
firstSevenCharString(animals);