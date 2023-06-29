let phoneBook = {
    usersList: {
    "A": 11111,
    "Tan": 22222,
    "Cat 1": 33333,
    "Cat 2": 44444,
    },
    showPhoneNumber (name) {
        if (name in this.usersList) {
            console.log(`${name}'s phone number is ${this.usersList[name]}`);
        }
        else console.log(`There is no person named ${name} in phone book`);
    },
    add (name, number) {
        this.usersList[name] = number;
    },
    delete (name) {
        delete this.usersList[name];
    },
}

phoneBook.add ('Nick', 55555);
phoneBook.delete ('Tan');

phoneBook.showPhoneNumber('Nick');
phoneBook.showPhoneNumber('Tan');

for (const name in phoneBook.usersList) {
    console.log(`${name} - ${phoneBook.usersList[name]}`);
}
