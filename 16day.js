const phoneBook = {
    "Ivan": 1234567890,
    "Joe": 'have a cancer',
    "Oleg Tinkoff": 'the best'
};

console.log(phoneBook["Oleg Tinkoff"]);
console.log(phoneBook.Ivan);

phoneBook['Daniel'] = 'weak dude';
phoneBook['Joe'] = 'died';

console.log(phoneBook.Joe);
console.log(phoneBook['Daniel']);