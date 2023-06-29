const phoneBook = {
  list: {
      "Anna": 111111111,
      "Ivan Ivanovich": 222222222,
      "Olga": 333333333,
      "Petr Petrovich": 444444444,
      "Svetlana": 555555555
  },
  addContact(name, number) {
    this.list[name] = number;
    if (name in this.list) {
    console.log(`${name} - ${phoneBook.list[name]} добавлен`)
    } 
  },
  delContact(name) {
    delete this.list[name]
    if (this.list[name] == undefined)
    console.log(`${name} удален`)
  },
  log() {
    for (const name in phoneBook.list)
    console.log(`${name} - ${phoneBook.list[name]}`)
  }
  };


phoneBook.addContact("Sanya", 666666666);
phoneBook.delContact("Olga");
phoneBook.log();