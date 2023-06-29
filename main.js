const phoneBook = {
    list: {
        'Me': 89998887777,
        'Brother': 89998881111,
    },
    add(name,number) {
        this.list[name] = number;
    },
    delete(name) {
        delete this.list[name];
    },
    show() {
        for (const name in phoneBook.list) {
            console.log(name + " - " + phoneBook.list[name]); // John
        }
    }
}
phoneBook.add('Dad',89998889988);
phoneBook.show();


