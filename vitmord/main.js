const phoneBook = {
    list: {
        'Vlad': 123456789,
        'Mom': 111222333,
        'John Doe': 777333000,
    },
    add(name, number) {
        this.list[name] = number
    },
    remove(name) {
        delete this.list[name]
    }
}

const brotherPhoneName = 'Bro'

phoneBook.list.Dasha = 555777999
phoneBook.list['Mom new'] = 333222111
delete phoneBook.list.Mom
phoneBook.list[brotherPhoneName] = 999999999
phoneBook.log = function () {
    console.log('it\'s a phonebook!');
}
phoneBook.callBro = function () {
    console.log(`call to ${this.list.Bro}!`);
}

const fullName = 'John Doe'
console.log(phoneBook.list[fullName]);
phoneBook.add('Mike', 666555666)
phoneBook.remove(fullName)


for (let name in phoneBook.list) {
    console.log(`${name} - ${phoneBook.list[name]}`);
}
