let animals = ['cat', 'dog', 'elephant', 'tiger', 'lion'];
let numbers = [1, 11, -2, 3, -10, 4];

// task 25.1. version 1
const moreSevenLetters = (words) => {
    res = '';
    for (word of words) {
        if (word.length > 6){
            res = word;
            break;
        }
    }
    return res;
}
console.log(moreSevenLetters(animals));


// task 25.1 version 2
const moreSevenLettersTwo = (words) => {
    i = words.findIndex(word => word.length > 6);
    return words[i];
}
console.log(moreSevenLettersTwo(animals));


// task 25.1 version 3
const moreSevenLettersThree = (words) => {
    const longWords = words.filter(word => word.length > 6);
    return longWords[0];
}
console.log(moreSevenLettersThree(animals));


// task 25.2 Найти все отрицательные числа
const negative = (numbers) => {
    return numbers.filter(elem => elem < 0);
}
console.log(negative(numbers));


// task 25.3 Новый массив с модулем числа
const absolute = (numbers) => {
    return numbers.map(number => Math.abs(number));
}
console.log(absolute(numbers));


// task 25.4 Сортировка по убыванию
const sortNumbers = (numbers) => {
    return numbers.sort((a, b) => b-a);
}
console.log(sortNumbers(numbers));
