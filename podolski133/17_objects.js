const phoneBook = {
  contact: {
    "Сергей Пименов": 89040356898,
    "Илья Иванов": 89201456892,
    "Денис Ильязов": 89542547814,
    "Олег Курочкин": 89256547895,
    "Дмитрий Филатов": 89562314789,
    "Евгений Сергеев": 89203669898
  },
  addContact(name, number) {
    this.contact[name] = number;
  },
  delContact(name) {
    delete (this.contact[name]);
  }
};

for (const name in phoneBook.contact) {
  console.log(`${name} - ${phoneBook.contact[name]}`);
}

// Метод добавления:
phoneBook.addContact("Александр Графов", 89603256565);
console.log(phoneBook.contact);

// Метод удаления:
phoneBook.delContact("Илья Иванов");
console.log(phoneBook.contact);