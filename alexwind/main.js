const phonebook = {
    list: {
        "Alex" : 8911123234,
        "Den"  : 8914908314,
        "Ben"  : 8991434133
    },    

    logMessage() { // метод вывода списка
        for (const name in phonebook.list) { 
            console.log(`${name} - ${phonebook.list[name]}`);
        }
    },

    addNewPerson(name, number) { // метод добавления пользователя в список
        if((name in phonebook.list)) {
            console.log('Данный пользователь уже существует.')
        } else {
            
        }
    this.list[name] = number;         
    },

    deletePerson(name) { // метод удаления польвателя из списка
        if(!(name in phonebook.list)) {
            console.log('Данные отсутствуют.')
        } else {
            delete this.list[name];
        }
    },
};

phonebook.deletePerson("Ben");
phonebook.addNewPerson("Arisha", 8911113456);
phonebook.addNewPerson("Arisha", 8911113456);
phonebook.logMessage();
