const phoneBook = {
    list: {
        "Bankomatik": 199903021,
        "Danya Bak": 609200022,
        "LP": 200023023,
        "Danya": 710200044,
        "Ilya": 123456785,
        "Mamochka": 196507066,
        "Kabachok": 608199977,
        "Zanuda": 200007118,
        "Arishka": 201019999,
        "Polina Task": 709200110
    },
    add(name, number) {
        this.list[name] = number;
    },
    del(name) {
        delete this.list[name];
    },
};
console.log(phoneBook.list);
phoneBook.add('Jane', 89224769555);
phoneBook.del('LP');
console.log(phoneBook.list);
console.log("Arishka's phone number is " + phoneBook.list.Arishka);
console.log("Danya Bak's phone number is " + phoneBook.list["Danya Bak"]);
    for (const name in phoneBook.list) {
        console.log(name, '-', phoneBook.list[name]);
    };