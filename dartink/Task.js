const phoneBook = {
    list: {
    "Sister": 89887778989,
    "Mom": 89878383789,
    "Dad": 98676844498
    },
    showNumber() {
        console.log(this.list);
    }
};
console.log(phoneBook);
phoneBook["Dad"] = 88005553535;
phoneBook.Sister = 88005553535;
delete phoneBook["Mom"];
phoneBook.Grandfather = 8967655;
console.log(phoneBook.Dad, phoneBook["Mom"]);
phoneBook.showNumber();
