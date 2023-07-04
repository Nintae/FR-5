const phoneBook = {
    "Alina": 89919763813,
    "Alex": 89139933111,
    "Sergey": 89139310111,
};

console.log(phoneBook);

phoneBook["Alexandra"] = 89939313331;
phoneBook['Alex'] = 89919393313;
delete phoneBook['Sergey'];

console.log(phoneBook);
console.log(phoneBook.Alex);
console.log(phoneBook["Alina"]);