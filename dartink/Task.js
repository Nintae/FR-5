const phoneBook = {
    list: {
    "Sister": 89887778989,
    "Mom": 89878383789,
    "Dad": 98676844498
    },
    addContact(name,number) {
        this.list[name] = number;
    },
    deleteContact(name) {
        delete this.list[name];
    }
    
};
phoneBook.addContact("Brother",888888888);
phoneBook.deleteContact("Mom");
for (const name in phoneBook.list) {
    console.log(`${name} - ${phoneBook.list[name]}`); }
console.log("Dad" in phoneBook.list);

