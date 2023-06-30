//for in
const phoneBook = {
    
        "Anna": 111111111,
        "Ivan Ivanovich": 222222222,
        "Olga": 333333333,
        "Petr Petrovich": 444444444,
        "Svetlana": 555555555
    
};

const phoneBookClone = {};

for (const name in phoneBook) {
    phoneBookClone[name] = phoneBook[name];
}
phoneBookClone["Sasha"] = 666666666
console.log(phoneBook)
console.log(phoneBookClone)

//object.assign

const phoneBook = {
    "Anna": 111111111, 
};

const phoneBookOne = {
    "Petr Petrovich": 444444444,
    "Svetlana": 555555555
};
const phoneBookTwo = {
    "Ivan Ivanovich": 222222222,
    "Olga": 333333333
};

Object.assign(phoneBook, phoneBookOne, phoneBookTwo);
console.log(phoneBook)
