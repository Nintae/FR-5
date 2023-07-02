const phoneBook = {
    contacts: {
        "Ziyod": 998997200000,
        "Madina": 998939875642,
        "Azim": 998909485362,
    },
    addContact(contactName, contactNum) {
        this.contacts[contactName] = contactNum;
    },
    deleteContact(contactName) {
        delete this.contacts[contactName]
    }
};
console.log(phoneBook);
phoneBook.addContact('Shaxnoza', 998997805544)
console.log(phoneBook);
phoneBook.deleteContact('Azim');
console.log(phoneBook);

for (const name in phoneBook.contacts) {
    console.log(`Contact: ${name}, his/her number is ${[phoneBook.contacts[name]]}`);

}