const phonebook = {
    list: {
        "Alex" : 8911123234,
        "Den"  : 8914908314,
        "Ben"  : 8991434133
    },    

    logMessage() { // метод вывода списка
        console.log(this.list)
    },

    addNewPerson(name, number) { // метод добавления пользователя в список
        this.list[name] = number; 
    },

    deletePerson(name) { // метод удаления польвателя из списка
        if(!(name in phonebook.list)) {
            console.log('Данные отсутствуют.')
        } else {
            delete this.list[name];
        }
        
    },

    checkPerson(name) { // метод проверки наличия пользователя
        if(!(name in phonebook.list)) {
            console.log('Данные отсутствуют.')
        } else {
            console.log('Проверка наличия пройдена.')
        }
    },  
};

for (const name in phonebook.list) { // вывод списка 
    console.log(`${name} - ${phonebook.list[name]}`);
}

phonebook.deletePerson("Ben");
phonebook.addNewPerson("Arisha", 8911113456);
phonebook.logMessage();
phonebook.checkPerson("Ale");
phonebook.checkPerson("Alex");