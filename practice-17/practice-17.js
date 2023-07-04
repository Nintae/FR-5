
const phoneBook = {
    list: {
     "Alina": 89919763813,
     "Alex": 89139933111,
     "Sergey": 89139310111,
    },
    add(name, number) {
        this.list[name] = number;
    },
    delete(name) {
        delete this.list[name];
    },
};

console.log(phoneBook.list);

phoneBook.add("Alexandra", 89939313331);
phoneBook.list.Alex = 89119999221;
phoneBook.add("Anastasya", 89913312212);
phoneBook.delete("Sergey");
console.log(phoneBook.list);

for (const name in phoneBook.list)  {
    console.log(name + " - " + phoneBook.list[name]);
};

