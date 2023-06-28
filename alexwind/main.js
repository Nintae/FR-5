const phonebook = {
    list: {
        "Alex" : 8911123234,
        "Den" : 8914908314,
        "Ben" : 8991434133
    },    
    log() { // метод вывода списка
        console.log(this.list)
    }
};



console.log(phonebook);

phonebook["Pen"] = 8924123456; // добавление в список
phonebook.Ben = 8912345678; // второй способ добавления в список

console.log(phonebook);

delete phonebook["Den"]; // удаление из списка

phonebook.log();


